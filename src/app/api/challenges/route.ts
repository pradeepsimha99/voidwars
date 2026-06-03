import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const challenges = await prisma.challenge.findMany({
    where: { active: true, startsAt: { lte: now }, endsAt: { gte: now } },
    include: {
      progress: {
        where: { userId: session.user.id },
      },
    },
  });

  return NextResponse.json(
    challenges.map((c) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      target: c.target,
      xpReward: c.xpReward,
      progress: c.progress[0]?.progress || 0,
      completed: c.progress[0]?.completed || false,
      claimed: c.progress[0]?.claimed || false,
    }))
  );
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { challengeId, action } = await request.json();
    const userId = session.user.id;

    if (action === "claim") {
      const progress = await prisma.challengeProgress.findUnique({
        where: { userId_challengeId: { userId, challengeId } },
      });

      if (!progress || !progress.completed || progress.claimed) {
        return NextResponse.json({ error: "Cannot claim reward" }, { status: 400 });
      }

      const challenge = await prisma.challenge.findUnique({ where: { id: challengeId } });
      if (!challenge) return NextResponse.json({ error: "Challenge not found" }, { status: 404 });

      await prisma.$transaction([
        prisma.challengeProgress.update({
          where: { id: progress.id },
          data: { claimed: true, claimedAt: new Date() },
        }),
        prisma.user.update({
          where: { id: userId },
          data: {
            xp: { increment: challenge.xpReward },
            coins: { increment: challenge.coinsReward },
          },
        }),
      ]);

      return NextResponse.json({ success: true, xpReward: challenge.xpReward, coinsReward: challenge.coinsReward });
    }

    if (action === "update_progress") {
      const { progress: newProgress } = await request.json();
      const challenge = await prisma.challenge.findUnique({ where: { id: challengeId } });
      if (!challenge) return NextResponse.json({ error: "Challenge not found" }, { status: 404 });

      await prisma.challengeProgress.upsert({
        where: { userId_challengeId: { userId, challengeId } },
        update: {
          progress: newProgress,
          completed: newProgress >= challenge.target,
        },
        create: {
          userId,
          challengeId,
          progress: newProgress,
          completed: newProgress >= challenge.target,
        },
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Challenges error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
