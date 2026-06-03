"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGameStore } from "@/store/game-store";
import { Trophy, Medal } from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const filters = ["Weekly", "Monthly", "All-Time"];

const medalColors = ["text-yellow-400", "text-gray-300", "text-amber-600"];

export default function LeaderboardsPage() {
  const { leaderboard } = useGameStore();
  const [activeFilter, setActiveFilter] = useState("All-Time");
  const [gameMode, setGameMode] = useState("Overall");

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Leaderboards</h1>
          <p className="text-gray-400 text-sm">Top players in the arena</p>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div variants={item}>
        <Card>
          <CardContent className="flex flex-wrap gap-3 py-4">
            <div className="flex rounded-lg bg-white/5 p-1">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                    activeFilter === f ? "bg-cyan-500/20 text-cyan-400" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="flex rounded-lg bg-white/5 p-1">
              {["Overall", "Deathmatch", "Team Deathmatch"].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setGameMode(mode)}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                    gameMode === mode ? "bg-purple-500/20 text-purple-400" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Leaderboard Table */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <h3 className="font-bold text-white">Rankings</h3>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {/* Header */}
            <div className="grid grid-cols-12 gap-2 px-5 py-3 border-b border-white/5 text-xs text-gray-500 uppercase tracking-wider font-medium">
              <div className="col-span-1">#</div>
              <div className="col-span-4">Player</div>
              <div className="col-span-2 text-center">Level</div>
              <div className="col-span-2 text-center">Rating</div>
              <div className="col-span-1 text-center">Wins</div>
              <div className="col-span-1 text-center">Kills</div>
              <div className="col-span-1 text-center">K/D</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-white/5">
              {leaderboard.map((entry, index) => (
                <div
                  key={entry.userId}
                  className={`grid grid-cols-12 gap-2 px-5 py-3 items-center transition-colors hover:bg-white/5 ${
                    entry.userId === "user-1" ? "bg-cyan-500/5" : ""
                  }`}
                >
                  <div className="col-span-1 flex items-center">
                    {index < 3 ? (
                      <Medal className={`w-5 h-5 ${medalColors[index]}`} />
                    ) : (
                      <span className="text-sm text-gray-500 font-mono">{entry.rank}</span>
                    )}
                  </div>
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-0.5 flex-shrink-0">
                      <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold text-white">
                        {entry.username[0]}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {entry.username} {entry.userId === "user-1" && <span className="text-cyan-400">(You)</span>}
                      </p>
                    </div>
                  </div>
                  <div className="col-span-2 text-center">
                    <span className="text-sm text-gray-300">{entry.level}</span>
                  </div>
                  <div className="col-span-2 text-center">
                    <Badge variant={entry.rankBadge.toLowerCase() as any} size="sm">{entry.rating}</Badge>
                  </div>
                  <div className="col-span-1 text-center text-sm text-gray-300">{entry.wins}</div>
                  <div className="col-span-1 text-center text-sm text-gray-300">{entry.kills}</div>
                  <div className="col-span-1 text-center text-sm text-gray-300">{entry.kdRatio.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
