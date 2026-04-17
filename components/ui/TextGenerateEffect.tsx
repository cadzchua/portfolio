"use client";
import { useEffect } from "react";
import { motion, stagger, useAnimate } from "framer-motion";
import { cn } from "@/utils/cn";

export const TextGenerateEffect = ({
  words,
  className,
  highlightLast = true,
}: {
  words: string;
  className?: string;
  highlightLast?: boolean;
}) => {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");
  useEffect(() => {
    animate(
      "span",
      { opacity: 1, y: 0, filter: "blur(0px)" },
      { duration: 0.8, delay: stagger(0.15), ease: [0.21, 0.47, 0.32, 0.98] }
    );
  }, [animate]);

  const renderWords = () => (
    <motion.div ref={scope} className="inline">
      {wordsArray.map((word, idx) => {
        const isLast = idx === wordsArray.length - 1;
        return (
          <motion.span
            key={word + idx}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            className={cn(
              "inline-block mr-3",
              highlightLast && isLast ? "text-gradient-purple" : "text-white"
            )}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.div>
  );

  return (
    <div className={cn("font-bold leading-tight tracking-tight", className)}>
      {renderWords()}
    </div>
  );
};
