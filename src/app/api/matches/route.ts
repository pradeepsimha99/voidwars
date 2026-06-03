import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const matches = await prisma.matchParticipant.findMany({
    where: { userId: session.user.id },
    include: { match: true },
    orderBy: { match: { createdAt: "desc" } },
    take: 20,
  });

  return NextResponse.json(
    matches.map((mp) => ({
      id: mp.matchId,
      mode: mp.match.mode,
      map: mp.match.map,
      date: mp.match.createdAt,
      duration: mp.match.duration,
      result: mp.result,
      kills: mp.kills,
      deaths: mp.deaths,
      assists: mp.assists,
      score: mp.score,
      xpEarned: mp.xpEarned,
    }))
  );
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { mode, map } = await request.json();

    const match = await prisma.match.create({
      data: {
        mode,
        map,
        status: "in_progress",
        startedAt: new Date(),
        participants: {
          create: {
            userId: session.user.id,
            kills: 0,
            deaths: 0,
            assists: 0,
            score: 0,
          },
        },
      },
    });

    return NextResponse.json(match);
  } catch (error) {
    console.error("Create match error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
