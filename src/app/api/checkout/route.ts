import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { createGatewayOrder } from "@/lib/payment";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

const schema = z.object({
  programSlug: z.string(),
  promoCode: z.string().optional(),
});

export async function POST(req: NextRequest) {
  if (!rateLimit(getClientIp(req), 5, 60_000)) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { programSlug, promoCode } = parsed.data;

  const program = await prisma.program.findUnique({
    where: { slug: programSlug, isActive: true },
  });
  if (!program) {
    return NextResponse.json({ error: "Program not found." }, { status: 404 });
  }

  // Check existing active enrollment
  const existing = await prisma.enrollment.findUnique({
    where: {
      userId_programId: { userId: session.userId, programId: program.id },
    },
  });
  if (existing) {
    return NextResponse.json(
      { error: "You are already enrolled in this program." },
      { status: 409 }
    );
  }

  // Promo code validation (server-side only — never trust client price)
  let discountPct = 0;
  let promoCodeId: string | undefined;
  if (promoCode) {
    const promo = await prisma.promoCode.findUnique({
      where: { code: promoCode.toUpperCase() },
    });
    if (
      promo &&
      promo.usesLeft > 0 &&
      (!promo.expiresAt || promo.expiresAt > new Date())
    ) {
      discountPct = promo.discountPct;
      promoCodeId = promo.id;
    }
  }

  const finalAmount = Math.round(
    program.priceInr * (1 - discountPct / 100)
  );

  // Create gateway order
  const gatewayResult = await createGatewayOrder(finalAmount);

  // Create DB order
  const order = await prisma.order.create({
    data: {
      userId: session.userId,
      programId: program.id,
      promoCodeId,
      amountInr: finalAmount,
      status: "CREATED",
    },
  });

  // Create pending payment record
  await prisma.payment.create({
    data: {
      orderId: order.id,
      gateway: gatewayResult.gateway,
      gatewayOrderId: gatewayResult.gatewayOrderId,
      amountInr: finalAmount,
      status: "PENDING",
    },
  });

  return NextResponse.json({
    orderId: order.id,
    amountInr: finalAmount,
    gateway: gatewayResult.gateway,
    gatewayOrderId: gatewayResult.gatewayOrderId,
    razorpayKey: gatewayResult.key,
    programTitle: program.title,
    discountPct,
    sandboxMode: gatewayResult.gateway === "sandbox",
  });
}
