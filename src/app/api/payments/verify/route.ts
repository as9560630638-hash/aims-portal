import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { verifyRazorpaySignature } from "@/lib/payment";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

const schema = z.object({
  orderId: z.string(),
  gateway: z.enum(["razorpay", "stripe", "sandbox"]),
  gatewayPaymentId: z.string().optional(),
  gatewaySignature: z.string().optional(),
});

export async function POST(req: NextRequest) {
  if (!rateLimit(getClientIp(req), 10, 60_000)) {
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

  const { orderId, gateway, gatewayPaymentId, gatewaySignature } = parsed.data;

  // Ownership check — only the order owner can verify
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { payment: true, program: true },
  });

  if (!order || order.userId !== session.userId) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  if (order.status === "PAID") {
    return NextResponse.json({ message: "Already paid.", alreadyEnrolled: true });
  }

  // Verify signature (Razorpay)
  if (gateway === "razorpay") {
    if (!gatewayPaymentId || !gatewaySignature || !order.payment?.gatewayOrderId) {
      return NextResponse.json({ error: "Missing payment details." }, { status: 400 });
    }
    const valid = verifyRazorpaySignature(
      order.payment.gatewayOrderId,
      gatewayPaymentId,
      gatewaySignature
    );
    if (!valid) {
      return NextResponse.json({ error: "Payment signature invalid." }, { status: 400 });
    }
  }

  // Sandbox: just trust it (dev only)
  if (gateway === "sandbox" && process.env.ALLOW_SANDBOX_PAYMENT !== "true") {
    return NextResponse.json({ error: "Sandbox payments disabled." }, { status: 403 });
  }

  // Atomic: mark paid, create enrollment
  const enrollment = await prisma.$transaction(async (tx) => {
    await tx.payment.update({
      where: { orderId },
      data: {
        status: "SUCCESS",
        gatewayPaymentId: gatewayPaymentId ?? `sandbox_${Date.now()}`,
        gatewaySignature,
        updatedAt: new Date(),
      },
    });

    await tx.order.update({
      where: { id: orderId },
      data: { status: "PAID", updatedAt: new Date() },
    });

    // Decrement promo uses
    if (order.promoCodeId) {
      await tx.promoCode.update({
        where: { id: order.promoCodeId },
        data: { usesLeft: { decrement: 1 } },
      });
    }

    return tx.enrollment.create({
      data: {
        userId: session.userId!,
        programId: order.programId,
        orderId,
        status: "ACTIVE",
        startedAt: new Date(),
      },
    });
  });

  return NextResponse.json({
    message: "Payment verified. Enrollment activated!",
    enrollmentId: enrollment.id,
    redirectTo: "/dashboard",
  });
}
