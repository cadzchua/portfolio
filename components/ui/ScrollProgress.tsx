"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[6000]"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #B789FA 0%, #00D4FF 100%)",
        boxShadow: "0 0 10px rgba(183,137,250,0.6)",
      }}
    />
  );
}
