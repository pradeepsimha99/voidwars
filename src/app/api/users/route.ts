import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, email, password } = body;

    if (!username || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });
    if (existing) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
        stats: { create: {} },
        settings: { create: {} },
      },
    });

    return NextResponse.json({
      id: user.id,
      username: user.username,
      email: user.email,
      level: user.level,
      rank: user.rank,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const username = searchParams.get("username");

    if (id) {
      const user = await prisma.user.findUnique({
        where: { id },
        include: { stats: true },
      });
      if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
      return NextResponse.json(user);
    }

    if (username) {
      const user = await prisma.user.findUnique({
        where: { username },
        include: { stats: true },
      });
      if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
      return NextResponse.json(user);
    }

    const users = await prisma.user.findMany({
      select: { id: true, username: true, avatar: true, level: true, rank: true, rating: true },
      orderBy: { rating: "desc" },
      take: 50,
    });

    return NextResponse.json(users);
  } catch (error) {
    console.error("Get users error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
