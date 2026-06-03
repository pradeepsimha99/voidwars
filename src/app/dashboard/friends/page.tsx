"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGameStore } from "@/store/game-store";
import { Users, UserPlus, MessageCircle, Gamepad2, X, Search, UserCheck, Clock } from "lucide-react";
import toast from "react-hot-toast";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function FriendsPage() {
  const { friends } = useGameStore();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"online" | "all" | "pending">("online");

  const online = friends.filter((f) => f.status === "online" || f.status === "in-game");
  const offline = friends.filter((f) => f.status === "offline");

  const filtered = activeTab === "online" ? online : activeTab === "all" ? friends : [];
  const searched = search ? filtered.filter((f) => f.username.toLowerCase().includes(search.toLowerCase())) : filtered;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Friends</h1>
          <p className="text-gray-400 text-sm">{online.length} friends online</p>
        </div>
        <Button size="sm" icon={<UserPlus className="w-4 h-4" />} onClick={() => toast.success("Friend request sent!")}>
          Add Friend
        </Button>
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardContent className="py-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  placeholder="Search friends..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="cyber-input pl-10"
                />
              </div>
              <div className="flex rounded-lg bg-white/5 p-1">
                {[
                  { key: "online", label: `Online (${online.length})` },
                  { key: "all", label: `All (${friends.length})` },
                  { key: "pending", label: "Pending" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                      activeTab === tab.key ? "bg-cyan-500/20 text-cyan-400" : "text-gray-400 hover:text-white"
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
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-white">
                {activeTab === "online" ? "Online Friends" : activeTab === "all" ? "All Friends" : "Pending Requests"}
              </h3>
            </div>
          </CardHeader>
          <CardContent>
            {activeTab === "pending" ? (
              <div className="text-center py-8">
                <UserCheck className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500">No pending friend requests</p>
              </div>
            ) : searched.length === 0 ? (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500">
                  {search ? "No friends match your search" : "No friends yet. Add some!"}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {searched.map((f) => (
                  <div key={f.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/[0.07] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-0.5">
                          <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-sm font-bold text-white">
                            {f.username[0]}
                          </div>
                        </div>
                        <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-gray-900 ${
                          f.status === "online" ? "bg-green-400" : f.status === "in-game" ? "bg-yellow-400" : "bg-gray-500"
                        }`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{f.username}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">Lv.{f.level} · {f.rank}</span>
                          <span className={`text-xs ${f.status === "online" ? "text-green-400" : f.status === "in-game" ? "text-yellow-400" : "text-gray-500"}`}>
                            {f.status === "in-game" ? "In Game" : f.status.charAt(0).toUpperCase() + f.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-cyan-400 transition-colors" title="Message">
                        <MessageCircle className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-green-400 transition-colors" title="Invite to party" onClick={() => toast.success(`Invited ${f.username} to party!`)}>
                        <Gamepad2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
