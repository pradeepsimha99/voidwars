import { create } from "zustand";
import type { Achievement, Challenge, Match, LeaderboardEntry, Notification, StoreItem, Friend, DashboardStats } from "@/types";
import { generateId } from "@/lib/utils";

type GameState = {
  achievements: Achievement[];
  challenges: Challenge[];
  matches: Match[];
  leaderboard: LeaderboardEntry[];
  notifications: Notification[];
  storeItems: StoreItem[];
  friends: Friend[];
  dashboardStats: DashboardStats;
  searchQueue: boolean;
  matchFound: boolean;
  isLoading: boolean;
  setSearchQueue: (searching: boolean) => void;
  setMatchFound: (found: boolean) => void;
  fetchMatches: () => Promise<void>;
  fetchFriends: () => Promise<void>;
  fetchLeaderboard: () => Promise<void>;
  fetchStoreItems: () => Promise<void>;
  fetchNotifications: () => Promise<void>;
  fetchChallenges: () => Promise<void>;
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void;
  markNotificationRead: (id: string) => void;
  claimChallenge: (id: string) => Promise<void>;
  purchaseItem: (itemId: string) => Promise<void>;
  equipItem: (itemId: string) => Promise<void>;
};

const demoDashboardStats: DashboardStats = {
  totalPlayers: 245892,
  activePlayers: 12543,
  matchesPlayed: 1894520,
  totalKills: 28945600,
};

export const useGameStore = create<GameState>((set) => ({
  achievements: [],
  challenges: [],
  matches: [],
  leaderboard: [],
  notifications: [],
  storeItems: [],
  friends: [],
  dashboardStats: demoDashboardStats,
  searchQueue: false,
  matchFound: false,
  isLoading: false,

  setSearchQueue: (searching) => set({ searchQueue: searching, matchFound: searching ? false : false }),
  setMatchFound: (found) => set({ matchFound: found, searchQueue: found ? false : false }),

  fetchMatches: async () => {
    try {
      const res = await fetch("/api/matches");
      if (res.ok) {
        const data = await res.json();
        set({ matches: data });
      }
    } catch (err) {
      console.error("Fetch matches error:", err);
    }
  },

  fetchFriends: async () => {
    try {
      const res = await fetch("/api/friends");
      if (res.ok) {
        const data = await res.json();
        set({ friends: data });
      }
    } catch (err) {
      console.error("Fetch friends error:", err);
    }
  },

  fetchLeaderboard: async () => {
    try {
      const res = await fetch("/api/leaderboard");
      if (res.ok) {
        const data = await res.json();
        set({ leaderboard: data });
      }
    } catch (err) {
      console.error("Fetch leaderboard error:", err);
    }
  },

  fetchStoreItems: async () => {
    try {
      const res = await fetch("/api/store");
      if (res.ok) {
        const data = await res.json();
        set({ storeItems: data });
      }
    } catch (err) {
      console.error("Fetch store items error:", err);
    }
  },

  fetchNotifications: async () => {
    try {
      const res = await fetch("/api/notifications");
      if (res.ok) {
        const data = await res.json();
        set({ notifications: data });
      }
    } catch (err) {
      console.error("Fetch notifications error:", err);
    }
  },

  fetchChallenges: async () => {
    try {
      const res = await fetch("/api/challenges");
      if (res.ok) {
        const data = await res.json();
        set({ challenges: data });
      }
    } catch (err) {
      console.error("Fetch challenges error:", err);
    }
  },

  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        { ...notification, id: generateId(), timestamp: new Date(), read: false },
        ...state.notifications,
      ],
    })),

  markNotificationRead: async (id) => {
    try {
      await fetch("/api/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationId: id, action: "mark_read" }),
      });
      set((state) => ({
        notifications: state.notifications.map((n) => n.id === id ? { ...n, read: true } : n),
      }));
    } catch (err) {
      console.error("Mark read error:", err);
    }
  },

  claimChallenge: async (id) => {
    try {
      const res = await fetch("/api/challenges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: id, action: "claim" }),
      });
      if (res.ok) {
        set((state) => ({
          challenges: state.challenges.map((c) => c.id === id ? { ...c, claimed: true } : c),
        }));
      }
    } catch (err) {
      console.error("Claim challenge error:", err);
    }
  },

  purchaseItem: async (itemId) => {
    try {
      const res = await fetch("/api/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, action: "purchase" }),
      });
      if (res.ok) {
        set((state) => ({
          storeItems: state.storeItems.map((i) => i.id === itemId ? { ...i, owned: true } : i),
        }));
      }
    } catch (err) {
      console.error("Purchase error:", err);
    }
  },

  equipItem: async (itemId) => {
    try {
      const res = await fetch("/api/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, action: "equip" }),
      });
      if (res.ok) {
        set((state) => ({
          storeItems: state.storeItems.map((i) =>
            i.id === itemId ? { ...i, equipped: !i.equipped } : { ...i, equipped: false }
          ),
        }));
      }
    } catch (err) {
      console.error("Equip error:", err);
    }
  },
}));
