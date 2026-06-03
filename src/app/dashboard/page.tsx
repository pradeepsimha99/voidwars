"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";
import { useGameStore } from "@/store/game-store";
import { getLevelFromXp, getRankColor, formatNumber, formatTime } from "@/lib/utils";
import { Swords, Trophy, Target, Flame, Clock, Users, ChevronRight, Gift, Bell, Gamepad2 } from "lucide-react";
import Link from "next/link";
import { Modal } from "@/components/ui/modal";
import { useState } from "react";

export default function DashboardHome() {
  const { user, stats } = useAuthStore();
  const { matches, challenges, friends, notifications, dashboardStats } = useGameStore();
  const [showMatchmaking, setShowMatchmaking] = useState(false);

  const { level, currentXp, nextLevelXp } = getLevelFromXp(user?.xp || 0);
  const xpPercent = Math.min((currentXp / nextLevelXp) * 100, 100);
  const unreadNotifs = notifications.filter((n) => !n.read).length;
  const recentMatches = matches.slice(0, 3);
  const onlineFriends = friends.filter((f) => f.status === "online" || f.status === "in-game");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 text-sm">Welcome back, Commander {user?.username}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard/chat">
            <Button variant="secondary" size="sm" icon={<Bell className="w-4 h-4" />}>
              {unreadNotifs > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">{unreadNotifs}</span>}
              Notifications
            </Button>
          </Link>
          <Button size="sm" icon={<Gamepad2 className="w-4 h-4" />} onClick={() => setShowMatchmaking(true)}>
            Quick Play
          </Button>
        </div>
      </motion.div>

      {/* Player Overview & XP */}
      <motion.div variants={item}>
        <Card glow className="p-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-0.5 flex-shrink-0">
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">{user?.username[0].toUpperCase()}</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-bold text-white">{user?.username}</h2>
                <Badge variant={(user?.rank || "bronze").toLowerCase() as any}>{user?.rank}</Badge>
                <Badge variant="default">Lv.{user?.level}</Badge>
              </div>
              <div className="mt-2 space-y-1">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Experience</span>
                  <span>{formatNumber(currentXp)} / {formatNumber(nextLevelXp)} XP</span>
                </div>
                <div className="xp-bar">
                  <motion.div
                    className="xp-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${xpPercent}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-white">{formatNumber(stats?.kills || 0)}</div>
                <div className="text-xs text-gray-500">Kills</div>
              </div>
              <div>
                <div className="text-lg font-bold text-white">{stats?.winRate.toFixed(1)}%</div>
                <div className="text-xs text-gray-500">Win Rate</div>
              </div>
              <div>
                <div className="text-lg font-bold text-white">{stats?.kdRatio.toFixed(2)}</div>
                <div className="text-xs text-gray-500">K/D</div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily Challenges */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-yellow-400" />
                <h3 className="font-bold text-white">Daily Challenges</h3>
              </div>
              <Link href="#" className="text-xs text-cyan-400 hover:text-cyan-300">View all</Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {challenges.map((c) => (
                <div key={c.id} className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium text-white">{c.title}</p>
                      <p className="text-xs text-gray-400">{c.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-yellow-400 font-medium">+{c.xpReward} XP</div>
                      {c.completed && !c.claimed && (
                        <Button size="sm" className="mt-1">Claim</Button>
                      )}
                      {c.claimed && (
                        <Badge variant="success" size="sm">Claimed</Badge>
                      )}
                    </div>
                  </div>
                  <div className="xp-bar">
                    <div
                      className="xp-bar-fill"
                      style={{ width: `${(c.progress / c.target) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{c.progress}/{c.target}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={item}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-white">Recent Matches</h3>
              </div>
              <Link href="/dashboard/profile" className="text-xs text-cyan-400 hover:text-cyan-300">View all</Link>
            </CardHeader>
            <CardContent className="space-y-2">
              {recentMatches.map((m) => (
                <div key={m.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${m.result === "win" ? "bg-green-400" : "bg-red-400"}`} />
                    <div>
                      <p className="text-sm font-medium text-white">{m.mode}</p>
                      <p className="text-xs text-gray-500">{m.map} · {formatTime(m.duration)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">{m.kills}/{m.deaths}/{m.assists}</p>
                    <p className="text-xs text-yellow-400">+{m.xpEarned} XP</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Friends Online */}
        <motion.div variants={item}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-400" />
                <h3 className="font-bold text-white">Friends Online</h3>
              </div>
              <Link href="/dashboard/friends" className="text-xs text-cyan-400 hover:text-cyan-300">
                {onlineFriends.length} online
              </Link>
            </CardHeader>
            <CardContent>
              {onlineFriends.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No friends online</p>
              ) : (
                <div className="space-y-2">
                  {onlineFriends.slice(0, 5).map((f) => (
                    <div key={f.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors">
                      <div className="relative">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-0.5">
                          <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold text-white">
                            {f.username[0]}
                          </div>
                        </div>
                        <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-gray-900 ${f.status === "online" ? "bg-green-400" : "bg-yellow-400"}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white">{f.username}</p>
                        <p className="text-xs text-gray-500">Lv.{f.level} · {f.rank}</p>
                      </div>
                      <span className="text-xs text-gray-400">{f.status === "online" ? "Online" : "In Game"}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Global Stats */}
        <motion.div variants={item}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <h3 className="font-bold text-white">Global Stats</h3>
              </div>
              <Link href="/dashboard/leaderboards" className="text-xs text-cyan-400 hover:text-cyan-300">Leaderboard</Link>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-white/5 text-center">
                  <div className="text-2xl font-bold text-cyan-400">{formatNumber(dashboardStats.activePlayers)}</div>
                  <div className="text-xs text-gray-500">Active Players</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 text-center">
                  <div className="text-2xl font-bold text-purple-400">{formatNumber(dashboardStats.matchesPlayed)}</div>
                  <div className="text-xs text-gray-500">Matches</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 text-center">
                  <div className="text-2xl font-bold text-pink-400">{formatNumber(dashboardStats.totalKills)}</div>
                  <div className="text-xs text-gray-500">Total Kills</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 text-center">
                  <div className="text-2xl font-bold text-green-400">{formatNumber(dashboardStats.totalPlayers)}</div>
                  <div className="text-xs text-gray-500">Total Players</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Matchmaking Modal */}
      <Modal open={showMatchmaking} onClose={() => setShowMatchmaking(false)} title="Find Match" size="sm">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center">
              <Swords className="w-8 h-8 text-cyan-400 animate-pulse-glow" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Choose Game Mode</h3>
            <p className="text-sm text-gray-400 mt-1">Select a mode to start matchmaking</p>
          </div>
          <div className="space-y-2">
            {["Deathmatch", "Team Deathmatch", "Capture The Flag"].map((mode) => (
              <Link key={mode} href="/game" onClick={() => setShowMatchmaking(false)}>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all group cursor-pointer">
                  <span className="text-sm font-medium text-white">{mode}</span>
                  <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}
