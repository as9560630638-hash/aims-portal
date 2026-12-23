import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;

  const cert = await prisma.certificate.findUnique({
    where: { code },
    include: {
      user: { select: { name: true, college: true } },
      enrollment: {
        include: { program: { select: { title: true, trackName: true, durationWeeks: true } } },
      },
    },
  });

  if (!cert) {
    return NextResponse.json({ error: "Certificate not found." }, { status: 404 });
  }

  return NextResponse.json({
    code: cert.code,
    studentName: cert.user.name,
    college: cert.user.college,
    trackName: cert.trackName,
    programTitle: cert.programTitle,
    durationWeeks: cert.enrollment.program.durationWeeks,
    issuedAt: cert.issuedAt,
    valid: true,
  });
}
