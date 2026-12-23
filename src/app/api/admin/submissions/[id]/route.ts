import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { generateCertCode } from "@/lib/cert";

const schema = z.object({
  status: z.enum(["CHANGES_REQUESTED", "APPROVED"]),
  score: z.number().min(0).max(100).optional(),
  feedback: z.string().max(2000).optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session.userId || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const submission = await prisma.projectSubmission.findUnique({
    where: { id },
    include: { requirement: true },
  });
  if (!submission) {
    return NextResponse.json({ error: "Submission not found." }, { status: 404 });
  }

  const updated = await prisma.projectSubmission.update({
    where: { id },
    data: {
      status: parsed.data.status,
      score: parsed.data.score,
      feedback: parsed.data.feedback,
      reviewedAt: new Date(),
    },
  });

  // Auto-cert: if approved, check if all required projects for the program are approved
  if (parsed.data.status === "APPROVED") {
    const enrollment = await prisma.enrollment.findFirst({
      where: {
        userId: submission.userId,
        programId: submission.requirement.programId,
        status: "ACTIVE",
      },
    });

    if (enrollment) {
      const allRequirements = await prisma.projectRequirement.findMany({
        where: { programId: submission.requirement.programId },
      });

      const approvedSubs = await prisma.projectSubmission.findMany({
        where: {
          userId: submission.userId,
          requirementId: { in: allRequirements.map((r) => r.id) },
          status: "APPROVED",
        },
      });

      if (approvedSubs.length >= allRequirements.length) {
        const existing = await prisma.certificate.findUnique({
          where: { enrollmentId: enrollment.id },
        });

        if (!existing) {
          const program = await prisma.program.findUnique({
            where: { id: submission.requirement.programId },
          });
          const code = generateCertCode(
            program!.trackSlug,
            submission.userId
          );
          await prisma.certificate.create({
            data: {
              code,
              userId: submission.userId,
              enrollmentId: enrollment.id,
              trackName: program!.trackName,
              programTitle: program!.title,
            },
          });
          await prisma.enrollment.update({
            where: { id: enrollment.id },
            data: { status: "COMPLETED" },
          });
        }
      }
    }
  }

  return NextResponse.json(updated);
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session.userId || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const { id } = await params;
  const submission = await prisma.projectSubmission.findUnique({
    where: { id },
    include: {
      user: { select: { name: true, email: true, college: true } },
      requirement: {
        include: { program: { select: { title: true, trackName: true } } },
      },
    },
  });

  if (!submission) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  return NextResponse.json(submission);
}
