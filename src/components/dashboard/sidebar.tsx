"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/store/auth-store";
import { useGameStore } from "@/store/game-store";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home, User, Trophy, Users, MessageCircle, Store, Backpack,
  Settings, Shield, Gamepad2, ChevronLeft, ChevronRight,
  Bell, LogOut, Menu, X, Swords
} from "lucide-react";

const navItems = [
  { label: "Home", icon: Home, href: "/dashboard" },
  { label: "Profile", icon: User, href: "/dashboard/profile" },
  { label: "Leaderboards", icon: Trophy, href: "/dashboard/leaderboards" },
  { label: "Friends", icon: Users, href: "/dashboard/friends" },
  { label: "Chat", icon: MessageCircle, href: "/dashboard/chat" },
  { label: "Store", icon: Store, href: "/dashboard/store" },
  { label: "Inventory", icon: Backpack, href: "/dashboard/inventory" },
  { label: "Settings", icon: Settings, href: "/dashboard/settings" },
  { label: "Admin", icon: Shield, href: "/dashboard/admin" },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { notifications } = useGameStore();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={cn("px-4 py-5 border-b border-white/5", collapsed && "px-2")}>
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            <Swords className="w-4 h-4 text-white" />
          </div>
          {!collapsed && <span className="font-bold cyber-gradient-text">VoidWars</span>}
        </Link>
      </div>

      {/* User Info */}
      {user && (
        <div className={cn("px-4 py-3 border-b border-white/5", collapsed && "px-2")}>
          <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-0.5 flex-shrink-0">
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-white font-bold text-sm">
                {user.username[0].toUpperCase()}
              </div>
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user.username}</p>
                <div className="flex items-center gap-1.5">
                  <Badge variant={user.rank.toLowerCase() as any} size="sm">{user.rank}</Badge>
                  <span className="text-xs text-gray-500">Lv.{user.level}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                isActive
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5",
                collapsed && "justify-center px-2"
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && (
                <>
                  <span className="text-sm font-medium">{item.label}</span>
                  {item.label === "Home" && unreadCount > 0 && (
                    <span className="ml-auto min-w-[20px] h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center px-1">
                      {unreadCount}
                    </span>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Game Launch Button */}
      <div className={cn("px-3 py-3 border-t border-white/5", collapsed && "px-2")}>
        <Link href="/game" onClick={() => setMobileOpen(false)}>
          <Button className="w-full" size={collapsed ? "sm" : "md"} icon={<Gamepad2 className="w-4 h-4" />}>
            {!collapsed && "Play Now"}
          </Button>
        </Link>
      </div>

      {/* Logout */}
      <div className={cn("px-3 py-2 border-t border-white/5", collapsed && "px-2")}>
        <button
          onClick={() => { logout(); setMobileOpen(false); }}
          className={cn(
            "flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all",
            collapsed && "justify-center px-2"
          )}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 hide-desktop p-2 rounded-lg bg-gray-900 border border-white/10 text-gray-400"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm hide-desktop" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile sidebar */}
      <div className={cn(
        "fixed left-0 top-0 bottom-0 z-40 w-64 bg-gray-900 border-r border-white/5 hide-desktop transition-transform duration-300",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {sidebarContent}
      </div>

      {/* Desktop sidebar */}
      <aside className={cn(
        "hidden md:flex flex-col h-screen bg-gray-900/50 border-r border-white/5 transition-all duration-300 sticky top-0",
        collapsed ? "w-16" : "w-64"
      )}>
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-gray-800 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white z-10"
        >
          {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>
        {sidebarContent}
      </aside>
    </>
  );
}
