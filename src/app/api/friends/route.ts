import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;

  const friendships = await prisma.friendship.findMany({
    where: { userId },
    include: {
      friend: {
        select: { id: true, username: true, avatar: true, level: true, rank: true },
      },
    },
  });

  const friends = friendships.map((f) => ({
    id: f.friend.id,
    username: f.friend.username,
    avatar: f.friend.avatar,
    level: f.friend.level,
    rank: f.friend.rank,
    status: "online" as const,
  }));

  return NextResponse.json(friends);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { targetUserId, action } = await request.json();
    const userId = session.user.id;

    if (action === "send") {
      const existing = await prisma.friendRequest.findFirst({
        where: {
          OR: [
            { senderId: userId, receiverId: targetUserId },
            { senderId: targetUserId, receiverId: userId },
          ],
        },
      });
      if (existing) {
        return NextResponse.json({ error: "Request already exists" }, { status: 409 });
      }

      const request_ = await prisma.friendRequest.create({
        data: { senderId: userId, receiverId: targetUserId },
      });

      await prisma.notification.create({
        data: {
          userId: targetUserId,
          type: "friend_request",
          title: "Friend Request",
          description: `${session.user.name || "Someone"} wants to be your friend`,
          actionUrl: "/dashboard/friends",
        },
      });

      return NextResponse.json(request_);
    }

    if (action === "accept") {
      const req = await prisma.friendRequest.findFirst({
        where: { senderId: targetUserId, receiverId: userId, status: "pending" },
      });
      if (!req) return NextResponse.json({ error: "Request not found" }, { status: 404 });

      await prisma.$transaction([
        prisma.friendRequest.update({ where: { id: req.id }, data: { status: "accepted" } }),
        prisma.friendship.create({ data: { userId, friendId: targetUserId } }),
        prisma.friendship.create({ data: { userId: targetUserId, friendId: userId } }),
      ]);

      return NextResponse.json({ success: true });
    }

    if (action === "reject") {
      const req = await prisma.friendRequest.findFirst({
        where: { senderId: targetUserId, receiverId: userId, status: "pending" },
      });
      if (!req) return NextResponse.json({ error: "Request not found" }, { status: 404 });

      await prisma.friendRequest.update({ where: { id: req.id }, data: { status: "rejected" } });
      return NextResponse.json({ success: true });
    }

    if (action === "remove") {
      await prisma.$transaction([
        prisma.friendship.deleteMany({ where: { userId, friendId: targetUserId } }),
        prisma.friendship.deleteMany({ where: { userId: targetUserId, friendId: userId } }),
      ]);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Friends error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
