import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const period = searchParams.get("period") || "all_time";

  const users = await prisma.user.findMany({
    where: { isBanned: false },
    select: {
      id: true,
      username: true,
      avatar: true,
      level: true,
      rank: true,
      rating: true,
      stats: { select: { wins: true, kills: true, kdRatio: true } },
    },
    orderBy: { rating: "desc" },
    take: 100,
  });

  return NextResponse.json(
    users.map((u, i) => ({
      rank: i + 1,
      userId: u.id,
      username: u.username,
      avatar: u.avatar,
      level: u.level,
      rankBadge: u.rank,
      rating: u.rating,
      wins: u.stats?.wins || 0,
      kills: u.stats?.kills || 0,
      kdRatio: u.stats?.kdRatio || 0,
    }))
  );
}
