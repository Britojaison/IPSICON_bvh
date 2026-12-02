"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";

export function Entrance({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className ? `entrance ${className}` : "entrance"}
        initial={{ y: 8 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
