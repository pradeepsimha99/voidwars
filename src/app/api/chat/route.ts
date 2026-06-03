import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "global";

  const messages = await prisma.message.findMany({
    where: type === "private" 
      ? { 
          OR: [
            { senderId: session.user.id, type: "private" },
            { receiverId: session.user.id, type: "private" },
          ]
        }
      : { type },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      sender: { select: { id: true, username: true, avatar: true } },
    },
  });

  return NextResponse.json(messages.reverse());
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { content, type, receiverId } = await request.json();
    if (!content?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const message = await prisma.message.create({
      data: {
        senderId: session.user.id,
        content: content.trim(),
        type: type || "global",
        receiverId: receiverId || null,
      },
      include: {
        sender: { select: { id: true, username: true, avatar: true } },
      },
    });

    return NextResponse.json(message);
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
