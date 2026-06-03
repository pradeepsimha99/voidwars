import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  const items = await prisma.storeItem.findMany({ where: { active: true } });
  return NextResponse.json(items);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { itemId, action } = await request.json();
    const userId = session.user.id;

    if (action === "purchase") {
      const item = await prisma.storeItem.findUnique({ where: { id: itemId } });
      if (!item) return NextResponse.json({ error: "Item not found" }, { status: 404 });

      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

      const cost = item.price;
      if (item.currency === "coins" && user.coins < cost) {
        return NextResponse.json({ error: "Insufficient coins" }, { status: 400 });
      }
      if (item.currency === "premium" && user.premiumCoins < cost) {
        return NextResponse.json({ error: "Insufficient premium coins" }, { status: 400 });
      }

      await prisma.$transaction([
        item.currency === "coins"
          ? prisma.user.update({ where: { id: userId }, data: { coins: { decrement: cost } } })
          : prisma.user.update({ where: { id: userId }, data: { premiumCoins: { decrement: cost } } }),
        prisma.purchase.create({ data: { userId, itemId, price: cost, currency: item.currency } }),
        prisma.inventoryItem.upsert({
          where: { userId_itemId: { userId, itemId } },
          update: {},
          create: { userId, itemId },
        }),
      ]);

      return NextResponse.json({ success: true });
    }

    if (action === "equip") {
      const invItem = await prisma.inventoryItem.findUnique({
        where: { userId_itemId: { userId, itemId } },
      });
      if (!invItem) return NextResponse.json({ error: "Item not owned" }, { status: 400 });

      await prisma.inventoryItem.update({
        where: { id: invItem.id },
        data: { equipped: !invItem.equipped },
      });

      return NextResponse.json({ success: true, equipped: !invItem.equipped });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Store error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
