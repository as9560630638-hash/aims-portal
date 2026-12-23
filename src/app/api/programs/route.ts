import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const track = searchParams.get("track");

  const programs = await prisma.program.findMany({
    where: { isActive: true, ...(track ? { trackSlug: track } : {}) },
    orderBy: [{ trackSlug: "asc" }, { durationWeeks: "asc" }],
  });

  return NextResponse.json(
    programs.map((p) => ({
      ...p,
      highlights: JSON.parse(p.highlights),
      syllabus: JSON.parse(p.syllabus),
      techStack: JSON.parse(p.techStack),
    }))
  );
}
