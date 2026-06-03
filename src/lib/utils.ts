import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toLocaleString();
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function getRankFromRating(rating: number): string {
  if (rating >= 2500) return "Champion";
  if (rating >= 2200) return "Master";
  if (rating >= 1900) return "Diamond";
  if (rating >= 1600) return "Platinum";
  if (rating >= 1300) return "Gold";
  if (rating >= 1000) return "Silver";
  return "Bronze";
}

export function getRankColor(rank: string): string {
  const colors: Record<string, string> = {
    Bronze: "rank-bronze",
    Silver: "rank-silver",
    Gold: "rank-gold",
    Platinum: "rank-platinum",
    Diamond: "rank-diamond",
    Master: "rank-master",
    Champion: "rank-champion",
  };
  return colors[rank] || "rank-bronze";
}

export function getXpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.15, level - 1));
}

export function getLevelFromXp(totalXp: number): { level: number; currentXp: number; nextLevelXp: number } {
  let level = 1;
  let xpNeeded = getXpForLevel(1);
  while (totalXp >= xpNeeded) {
    totalXp -= xpNeeded;
    level++;
    xpNeeded = getXpForLevel(level);
  }
  return { level, currentXp: totalXp, nextLevelXp: xpNeeded };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function debounce<T extends (...args: unknown[]) => unknown>(fn: T, delay: number) {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}
