import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const schema = z.object({ tutorialId: z.string() });

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const tutorial = await prisma.tutorial.findUnique({
    where: { id: parsed.data.tutorialId },
  });
  if (!tutorial) {
    return NextResponse.json({ error: "Tutorial not found." }, { status: 404 });
  }

  await prisma.tutorialProgress.upsert({
    where: {
      userId_tutorialId: {
        userId: session.userId,
        tutorialId: parsed.data.tutorialId,
      },
    },
    update: { completedAt: new Date() },
    create: { userId: session.userId, tutorialId: parsed.data.tutorialId },
  });

  return NextResponse.json({ message: "Marked as completed." });
}

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ completed: [] });
  }

  const { searchParams } = new URL(req.url);
  const track = searchParams.get("track");

  const progress = await prisma.tutorialProgress.findMany({
    where: {
      userId: session.userId,
      ...(track
        ? { tutorial: { trackSlug: track } }
        : {}),
    },
    select: { tutorialId: true, completedAt: true },
  });

  return NextResponse.json({ completed: progress.map((p) => p.tutorialId) });
}
