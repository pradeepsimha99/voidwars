"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/store/auth-store";
import { useGameStore } from "@/store/game-store";
import { getLevelFromXp, formatNumber, getRankColor } from "@/lib/utils";
import { Target, Swords, Skull, Shield, Crosshair, Medal, Sparkles } from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function ProfilePage() {
  const { user, stats } = useAuthStore();
  const { achievements, storeItems } = useGameStore();
  const { level, currentXp, nextLevelXp } = getLevelFromXp(user?.xp || 0);
  const xpPercent = Math.min((currentXp / nextLevelXp) * 100, 100);
  const equippedItems = storeItems.filter((i) => i.equipped);

  const statCards = [
    { label: "Matches Played", value: formatNumber(stats?.matchesPlayed || 0), icon: Swords, color: "text-cyan-400" },
    { label: "Wins", value: formatNumber(stats?.wins || 0), icon: Medal, color: "text-green-400" },
    { label: "Kills", value: formatNumber(stats?.kills || 0), icon: Crosshair, color: "text-red-400" },
    { label: "Deaths", value: formatNumber(stats?.deaths || 0), icon: Skull, color: "text-gray-400" },
    { label: "K/D Ratio", value: stats?.kdRatio.toFixed(2) || "0", icon: Target, color: "text-yellow-400" },
    { label: "Accuracy", value: `${stats?.accuracy.toFixed(1)}%`, icon: Target, color: "text-purple-400" },
    { label: "Win Rate", value: `${stats?.winRate.toFixed(1)}%`, icon: Shield, color: "text-cyan-400" },
    { label: "Headshot %", value: `${stats?.headshotPercentage.toFixed(1)}%`, icon: Crosshair, color: "text-pink-400" },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.h1 variants={item} className="text-2xl md:text-3xl font-bold text-white">Player Profile</motion.h1>

      {/* Profile Header */}
      <motion.div variants={item}>
        <Card glow className="p-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-0.5 flex-shrink-0">
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">{user?.username[0].toUpperCase()}</span>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start flex-wrap">
                <h2 className="text-2xl font-bold text-white">{user?.username}</h2>
                <Badge variant={(user?.rank || "bronze").toLowerCase() as any}>{user?.rank}</Badge>
              </div>
              <p className="text-gray-400 text-sm mt-1">Joined {user?.createdAt?.toLocaleDateString()}</p>
              <div className="mt-3 max-w-md">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Level {user?.level}</span>
                  <span>{formatNumber(currentXp)} / {formatNumber(nextLevelXp)} XP</span>
                </div>
                <div className="xp-bar">
                  <div className="xp-bar-fill" style={{ width: `${xpPercent}%` }} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 justify-center md:justify-start">
                <span className="text-sm text-gray-400">Rating: <span className="text-white font-bold">{user?.rating}</span></span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Player Statistics */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <h3 className="font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-400" /> Player Statistics
            </h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {statCards.map((stat) => (
                <div key={stat.label} className="p-3 rounded-lg bg-white/5 border border-white/5 text-center">
                  <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-1`} />
                  <div className="text-lg font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Achievements & Cosmetics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Achievement Showcase */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Medal className="w-5 h-5 text-yellow-400" />
                  <h3 className="font-bold text-white">Achievements</h3>
                </div>
                <span className="text-xs text-gray-400">{achievements.filter((a) => a.unlocked).length}/{achievements.length}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 max-h-[400px] overflow-y-auto">
              {achievements.map((a) => (
                <div
                  key={a.id}
                  className={`p-3 rounded-lg border transition-all ${a.unlocked ? "bg-white/5 border-white/10" : "bg-white/[0.02] border-white/5 opacity-50"}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${a.unlocked ? "bg-yellow-500/20" : "bg-gray-800"}`}>
                        <span className={`text-lg ${a.unlocked ? "text-yellow-400" : "text-gray-600"}`}>🏆</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{a.name}</p>
                        <p className="text-xs text-gray-500">{a.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={a.rarity === "Legendary" ? "gold" : a.rarity === "Epic" ? "master" : a.rarity === "Rare" ? "cyan" : "default"} size="sm">
                        {a.rarity}
                      </Badge>
                      {!a.unlocked && a.maxProgress > 1 && (
                        <div className="text-xs text-gray-600 mt-1">{a.progress}/{a.maxProgress}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Cosmetic Collection */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-pink-400" />
                  <h3 className="font-bold text-white">Cosmetics</h3>
                </div>
                <span className="text-xs text-gray-400">{storeItems.filter((i) => i.owned).length} owned</span>
              </div>
            </CardHeader>
            <CardContent>
              {equippedItems.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Currently Equipped</p>
                  <div className="flex gap-2">
                    {equippedItems.map((item) => (
                      <div key={item.id} className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                        <div className="w-8 h-8 rounded bg-cyan-500/20 flex items-center justify-center text-lg">⚔️</div>
                        <p className="text-[10px] text-cyan-400 text-center mt-1">{item.name.split(" ")[0]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 gap-2">
                {storeItems.filter((i) => i.owned).slice(0, 8).map((item) => (
                  <div key={item.id} className={`p-2 rounded-lg border text-center ${item.equipped ? "bg-cyan-500/10 border-cyan-500/30" : "bg-white/5 border-white/10"}`}>
                    <div className="text-sm font-medium text-white truncate">{item.name}</div>
                    <Badge variant={item.rarity === "Legendary" ? "gold" : item.rarity === "Epic" ? "master" : item.rarity === "Rare" ? "cyan" : "default"} size="sm">
                      {item.rarity}
                    </Badge>
                  </div>
                ))}
              </div>
              {storeItems.filter((i) => i.owned).length === 0 && (
                <p className="text-sm text-gray-500 text-center py-8">No cosmetics owned yet. Visit the store!</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
