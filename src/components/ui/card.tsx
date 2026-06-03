import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, glow, hover = true, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "glass rounded-xl transition-all duration-300",
        hover && "hover:border-white/15 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:-translate-y-0.5",
        glow && "border-cyan-500/20 hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)]",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("px-5 pt-5 pb-3", className)}>{children}</div>;
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("px-5 py-3", className)}>{children}</div>;
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("px-5 py-3 border-t border-white/5", className)}>{children}</div>;
}
