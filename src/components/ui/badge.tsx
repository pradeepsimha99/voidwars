import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "bronze" | "silver" | "gold" | "platinum" | "diamond" | "master" | "champion" | "cyan" | "magenta" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const variantStyles: Record<string, string> = {
  default: "bg-white/10 text-gray-300",
  bronze: "bg-gradient-to-r from-amber-700 to-amber-600 text-white",
  silver: "bg-gradient-to-r from-gray-400 to-gray-300 text-black",
  gold: "bg-gradient-to-r from-yellow-500 to-amber-500 text-black",
  platinum: "bg-gradient-to-r from-slate-300 to-gray-200 text-black",
  diamond: "bg-gradient-to-r from-cyan-300 to-blue-400 text-black",
  master: "bg-gradient-to-r from-pink-500 to-purple-600 text-white",
  champion: "bg-gradient-to-r from-yellow-400 to-red-500 text-white",
  cyan: "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30",
  magenta: "bg-pink-500/20 text-pink-400 border border-pink-500/30",
  success: "bg-green-500/20 text-green-400 border border-green-500/30",
  warning: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
  danger: "bg-red-500/20 text-red-400 border border-red-500/30",
};

export function Badge({ children, variant = "default", size = "sm", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-bold uppercase tracking-wider rounded-full",
        size === "sm" && "px-2 py-0.5 text-[10px]",
        size === "md" && "px-3 py-1 text-xs",
        size === "lg" && "px-4 py-1.5 text-sm",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
