import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ trackSlug: string; articleSlug: string }> }
) {
  const { trackSlug, articleSlug } = await params;
  const session = await getSession();

  const tutorial = await prisma.tutorial.findUnique({
    where: { trackSlug_articleSlug: { trackSlug, articleSlug } },
    include: { module: true },
  });

  if (!tutorial) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }

  // Non-preview content requires enrollment
  if (!tutorial.isPreview && !session.userId) {
    return NextResponse.json(
      { error: "Enrollment required.", requiresEnrollment: true },
      { status: 403 }
    );
  }

  if (!tutorial.isPreview && session.userId) {
    const enrollment = await prisma.enrollment.findFirst({
      where: {
        userId: session.userId,
        program: { trackSlug },
        status: { in: ["ACTIVE", "COMPLETED"] },
      },
    });
    if (!enrollment) {
      return NextResponse.json(
        { error: "Enrollment required.", requiresEnrollment: true },
        { status: 403 }
      );
    }
  }

  // Check completion status
  let isCompleted = false;
  if (session.userId) {
    const progress = await prisma.tutorialProgress.findUnique({
      where: {
        userId_tutorialId: { userId: session.userId, tutorialId: tutorial.id },
      },
    });
    isCompleted = !!progress;
  }

  // Prev / Next navigation
  const siblings = await prisma.tutorial.findMany({
    where: { trackSlug },
    orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
    select: { articleSlug: true, title: true, isPreview: true },
  });

  const idx = siblings.findIndex((s) => s.articleSlug === articleSlug);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;

  return NextResponse.json({
    ...tutorial,
    tags: JSON.parse(tutorial.tags),
    isCompleted,
    prev,
    next,
  });
}
