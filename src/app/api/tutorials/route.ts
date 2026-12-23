import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const track = searchParams.get("track");
  const q = searchParams.get("q");

  const tutorials = await prisma.tutorial.findMany({
    where: {
      ...(track ? { trackSlug: track } : {}),
      ...(q
        ? {
            OR: [
              { title: { contains: q } },
              { excerpt: { contains: q } },
              { tags: { contains: q } },
            ],
          }
        : {}),
    },
    include: { module: { select: { title: true, slug: true, order: true } } },
    orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
  });

  return NextResponse.json(
    tutorials.map((t) => ({ ...t, tags: JSON.parse(t.tags) }))
  );
}
