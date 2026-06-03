"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGameStore } from "@/store/game-store";
import { Shield, Users, Activity, AlertTriangle, BarChart3, Server, EyeOff, Ban } from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function AdminPage() {
  const { dashboardStats } = useGameStore();

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Admin Panel</h1>
            <p className="text-gray-400 text-sm">System administration & moderation</p>
          </div>
        </div>
      </motion.div>

      {/* System Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Players", value: "12,543", icon: Users, color: "text-cyan-400", bg: "bg-cyan-500/10" },
          { label: "Server Status", value: "Operational", icon: Server, color: "text-green-400", bg: "bg-green-500/10" },
          { label: "Active Reports", value: "23", icon: AlertTriangle, color: "text-yellow-400", bg: "bg-yellow-500/10" },
          { label: "Banned Users", value: "1,247", icon: Ban, color: "text-red-400", bg: "bg-red-500/10" },
        ].map((stat) => (
          <motion.div key={stat.label} variants={item}>
            <Card>
              <CardContent className="flex items-center gap-4 py-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reports */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <h3 className="font-bold text-white">Recent Reports</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { user: "Player_245", reason: "Cheating/Hacks", status: "Pending" },
                { user: "ToxicGamer99", reason: "Verbal Abuse", status: "Resolved" },
                { user: "xX_Sniper_Xx", reason: "Team Killing", status: "Pending" },
                { user: "NoobSlayer", reason: "Exploiting", status: "Under Review" },
              ].map((report, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-xs text-red-400 font-bold">
                      {report.user[0]}
                    </div>
                    <div>
                      <p className="text-sm text-white">{report.user}</p>
                      <p className="text-xs text-gray-500">{report.reason}</p>
                    </div>
                  </div>
                  <Badge variant={report.status === "Pending" ? "warning" : report.status === "Resolved" ? "success" : "cyan"} size="sm">
                    {report.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* System Monitoring */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-white">System Metrics</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "CPU Usage", value: 45, color: "bg-cyan-500" },
                { label: "Memory Usage", value: 62, color: "bg-purple-500" },
                { label: "Network Bandwidth", value: 78, color: "bg-green-500" },
                { label: "Database Load", value: 23, color: "bg-yellow-500" },
              ].map((metric) => (
                <div key={metric.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{metric.label}</span>
                    <span className="text-gray-400">{metric.value}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${metric.color}`}
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Actions */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-white">Moderation Actions</h3>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {[
                { action: "User banned", user: "Hacker_Pro", moderator: "Admin", date: "2 min ago" },
                { action: "Chat warning", user: "Spammer_X", moderator: "AutoMod", date: "15 min ago" },
                { action: "Report resolved", user: "Player_245", moderator: "Mod_01", date: "1 hour ago" },
                { action: "Item removed", user: "Exploiter_99", moderator: "Admin", date: "3 hours ago" },
              ].map((action, i) => (
                <div key={i} className="flex items-center justify-between px-5 py-3">
                  <div className="flex items-center gap-3">
                    <EyeOff className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-sm text-white">{action.action}</p>
                      <p className="text-xs text-gray-500">{action.user}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">{action.moderator}</p>
                    <p className="text-xs text-gray-600">{action.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
