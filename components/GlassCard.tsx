"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  animate?: boolean;
  delay?: number;
}

export default function GlassCard({
  children,
  className = "",
  strong = false,
  animate = true,
  delay = 0,
}: GlassCardProps) {
  const glassClass = strong ? "glass-strong" : "glass";

  if (!animate) {
    return (
      <div
        className={`${glassClass} rounded-3xl shadow-2xl ${className}`}
        style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)" }}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`${glassClass} rounded-3xl shadow-2xl ${className}`}
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)" }}
    >
      {children}
    </motion.div>
  );
}
