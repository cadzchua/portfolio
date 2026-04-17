"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "purple" | "cyan" | "none";
  hover?: boolean;
}

export default function GlassCard({
  children,
  className,
  glowColor = "none",
  hover = false,
}: GlassCardProps) {
  const glowClass =
    glowColor === "purple"
      ? "shadow-neon-purple"
      : glowColor === "cyan"
      ? "shadow-neon-cyan"
      : "";

  if (hover) {
    return (
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={cn("glass-card rounded-2xl", glowClass, className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cn("glass-card rounded-2xl", glowClass, className)}>
      {children}
    </div>
  );
}
