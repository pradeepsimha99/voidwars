import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({ label, error, icon, className, ...props }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-gray-400">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            {icon}
          </div>
        )}
        <input
          className={cn(
            "cyber-input w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-gray-100 placeholder-gray-500 transition-all duration-300 focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.15)] focus:outline-none",
            icon && "pl-10",
            error && "border-red-500/50 focus:border-red-500/50 focus:shadow-[0_0_15px_rgba(255,51,85,0.15)]",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
