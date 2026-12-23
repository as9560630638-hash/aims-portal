import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const schema = z.object({
  requirementId: z.string(),
  githubUrl: z.string().url(),
  demoUrl: z.string().url(),
  videoUrl: z.string().url().optional(),
  notes: z.string().max(2000).optional(),
});

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0].message },
      { status: 400 }
    );
  }

  // Verify the requirement exists and user is enrolled in that program
  const requirement = await prisma.projectRequirement.findUnique({
    where: { id: parsed.data.requirementId },
    include: { program: true },
  });
  if (!requirement) {
    return NextResponse.json(
      { error: "Project requirement not found." },
      { status: 404 }
    );
  }

  const enrollment = await prisma.enrollment.findUnique({
    where: {
      userId_programId: {
        userId: session.userId,
        programId: requirement.programId,
      },
    },
  });
  if (!enrollment || enrollment.status !== "ACTIVE") {
    return NextResponse.json(
      { error: "You must be enrolled to submit projects." },
      { status: 403 }
    );
  }

  const submission = await prisma.projectSubmission.upsert({
    where: {
      // If already submitted, update it
      id: (
        await prisma.projectSubmission.findFirst({
          where: {
            userId: session.userId,
            requirementId: parsed.data.requirementId,
          },
          select: { id: true },
        })
      )?.id ?? "new",
    },
    update: {
      ...parsed.data,
      status: "SUBMITTED",
      submittedAt: new Date(),
      feedback: null,
      score: null,
    },
    create: {
      userId: session.userId,
      ...parsed.data,
      status: "SUBMITTED",
    },
  });

  return NextResponse.json(submission, { status: 201 });
}

export async function GET() {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const submissions = await prisma.projectSubmission.findMany({
    where: { userId: session.userId },
    include: {
      requirement: {
        include: { program: { select: { title: true, trackName: true } } },
      },
    },
    orderBy: { submittedAt: "desc" },
  });

  return NextResponse.json(submissions);
}
