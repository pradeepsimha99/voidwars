"use client";

import { useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { useAuthStore } from "@/store/auth-store";
import { useGameStore } from "@/store/game-store";
import { useSocket } from "@/lib/socket-client";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, fetchUser } = useAuthStore();
  const {
    fetchMatches, fetchFriends, fetchLeaderboard,
    fetchStoreItems, fetchNotifications, fetchChallenges,
  } = useGameStore();

  // Connect Socket.io
  useSocket(user?.id, user?.username);

  // Fetch live data on mount
  useEffect(() => {
    if (user?.id) {
      fetchUser(user.id);
      fetchMatches();
      fetchFriends();
      fetchLeaderboard();
      fetchStoreItems();
      fetchNotifications();
      fetchChallenges();
    }
  }, [user?.id]);

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 pt-16 md:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
