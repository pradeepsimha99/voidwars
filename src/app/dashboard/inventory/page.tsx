"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGameStore } from "@/store/game-store";
import { Backpack, Search, Check } from "lucide-react";
import toast from "react-hot-toast";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function InventoryPage() {
  const { storeItems, equipItem } = useGameStore();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "equipped">("all");

  const owned = storeItems.filter((i) => i.owned);
  const filtered = owned.filter((i) => {
    if (search && !i.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === "equipped" && !i.equipped) return false;
    return true;
  });

  const rarityBorder: Record<string, string> = {
    Common: "border-gray-600/30",
    Rare: "border-blue-500/30",
    Epic: "border-purple-500/30",
    Legendary: "border-yellow-500/30",
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
          <Backpack className="w-7 h-7 text-purple-400" /> Inventory
        </h1>
        <p className="text-gray-400 text-sm">{owned.length} items owned · {owned.filter((i) => i.equipped).length} equipped</p>
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardContent className="py-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  placeholder="Search inventory..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="cyber-input pl-10"
                />
              </div>
              <div className="flex rounded-lg bg-white/5 p-1">
                {[
                  { key: "all", label: `All (${owned.length})` },
                  { key: "equipped", label: `Equipped (${owned.filter(i => i.equipped).length})` },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setFilter(tab.key as any)}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                      filter === tab.key ? "bg-cyan-500/20 text-cyan-400" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Backpack className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-500">No items found. Visit the store!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((item) => (
              <Card key={item.id} className={`overflow-hidden ${rarityBorder[item.rarity]} ${item.equipped ? "ring-1 ring-cyan-500/30" : ""}`}>
                <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-4xl">⚔️</div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-sm font-bold text-white">{item.name}</h3>
                      <p className="text-xs text-gray-500">{item.type}</p>
                    </div>
                    <Badge
                      variant={item.rarity === "Legendary" ? "gold" : item.rarity === "Epic" ? "master" : item.rarity === "Rare" ? "cyan" : "default"}
                      size="sm"
                    >
                      {item.rarity}
                    </Badge>
                  </div>
                  <Button
                    variant={item.equipped ? "primary" : "secondary"}
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      equipItem(item.id);
                      toast.success(item.equipped ? "Item unequipped" : `${item.name} equipped!`);
                    }}
                    icon={item.equipped ? <Check className="w-3 h-3" /> : undefined}
                  >
                    {item.equipped ? "Equipped" : "Equip"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
