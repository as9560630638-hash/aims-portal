import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const program = await prisma.program.findUnique({ where: { slug } });
  if (!program) {
    return NextResponse.json({ error: "Program not found." }, { status: 404 });
  }
  return NextResponse.json({
    ...program,
    highlights: JSON.parse(program.highlights),
    syllabus: JSON.parse(program.syllabus),
    techStack: JSON.parse(program.techStack),
  });
}
