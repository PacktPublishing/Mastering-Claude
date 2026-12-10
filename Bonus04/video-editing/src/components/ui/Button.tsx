import React from "react";
import { cn } from "@/lib/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "icon";
  active?: boolean;
}

export function Button({ variant = "default", size = "md", active, className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-studio-accent disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && "bg-studio-accent text-white hover:bg-studio-accent-hover",
        variant === "ghost" && "text-studio-text-dim hover:bg-white/10 hover:text-studio-text",
        variant === "outline" && "border border-studio-border text-studio-text-dim hover:bg-white/5",
        variant === "danger" && "bg-red-700 text-white hover:bg-red-600",
        size === "sm" && "h-7 px-2 text-xs",
        size === "md" && "h-8 px-3 text-sm",
        size === "icon" && "h-8 w-8",
        active && "bg-white/15 text-studio-text",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
