"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGameStore } from "@/store/game-store";
import { Store, Search, Filter, ShoppingCart, Sparkles, Check } from "lucide-react";
import toast from "react-hot-toast";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const categories = ["All", "Character Skins", "Weapon Skins", "Emotes", "Bundles"];

export default function StorePage() {
  const { storeItems, purchaseItem } = useGameStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = storeItems.filter((i) => {
    if (category !== "All" && i.category !== category) return false;
    if (search && !i.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const rarityColors: Record<string, string> = {
    Common: "border-gray-500/30",
    Rare: "border-blue-500/30",
    Epic: "border-purple-500/30",
    Legendary: "border-yellow-500/30",
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
          <Store className="w-7 h-7 text-cyan-400" /> Store
        </h1>
        <p className="text-gray-400 text-sm">Premium cosmetics and gear</p>
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardContent className="py-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  placeholder="Search items..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="cyber-input pl-10"
                />
              </div>
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      category === cat ? "bg-cyan-500/20 text-cyan-400" : "bg-white/5 text-gray-400 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((item) => (
          <Card key={item.id} className={`overflow-hidden ${rarityColors[item.rarity]} ${item.owned ? "opacity-80" : ""}`}>
            <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
              <div className="text-4xl">⚔️</div>
              {item.rarity === "Legendary" && (
                <Sparkles className="absolute top-2 right-2 w-4 h-4 text-yellow-400" />
              )}
              {item.equipped && (
                <Badge variant="success" size="sm" className="absolute top-2 left-2">Equipped</Badge>
              )}
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-sm font-bold text-white">{item.name}</h3>
                  <p className="text-xs text-gray-500">{item.category}</p>
                </div>
                <Badge
                  variant={item.rarity === "Legendary" ? "gold" : item.rarity === "Epic" ? "master" : item.rarity === "Rare" ? "cyan" : "default"}
                  size="sm"
                >
                  {item.rarity}
                </Badge>
              </div>
              <p className="text-xs text-gray-500 mb-3 line-clamp-2">{item.description}</p>
              {item.owned ? (
                <Button
                  variant={item.equipped ? "primary" : "secondary"}
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    purchaseItem(item.id);
                    toast.success(item.equipped ? "Item unequipped" : "Item equipped!");
                  }}
                  icon={item.equipped ? <Check className="w-3 h-3" /> : undefined}
                >
                  {item.equipped ? "Equipped" : "Equip"}
                </Button>
              ) : (
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    purchaseItem(item.id);
                    toast.success(`Purchased ${item.name}!`);
                  }}
                  icon={<ShoppingCart className="w-3 h-3" />}
                >
                  {item.price} {item.currency === "premium" ? "💎" : "🪙"}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </motion.div>
  );
}
