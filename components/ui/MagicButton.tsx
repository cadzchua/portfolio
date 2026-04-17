"use client";

import { cn } from "@/utils/cn";

const MagicButton = ({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
  variant = "primary",
}: {
  title: string;
  icon?: React.ReactNode;
  position?: string;
  handleClick?: () => void;
  otherClasses?: string;
  variant?: "primary" | "ghost";
}) => {
  if (variant === "ghost") {
    return (
      <button
        onClick={handleClick}
        className={cn(
          "group relative inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white/90 hover:text-white transition-all duration-300 glass-card hover:shadow-neon-purple",
          otherClasses
        )}
      >
        {position === "left" && icon}
        <span>{title}</span>
        {position === "right" && icon}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "group relative inline-flex items-center h-12 overflow-hidden rounded-full p-[1.5px] focus:outline-none transition-all duration-300 hover:shadow-neon-purple",
        otherClasses
      )}
    >
      {/* Animated gradient border */}
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from var(--angle, 0deg), #B789FA, #00D4FF, #B789FA)",
          animation: "spin 4s linear infinite",
        }}
      />
      {/* Inner surface */}
      <span className="relative z-10 inline-flex h-full items-center justify-center gap-2.5 rounded-full bg-[#0a0a1a] px-8 text-sm font-semibold text-white backdrop-blur-sm transition-colors group-hover:bg-[#13132a] min-w-[180px]">
        {position === "left" && icon}
        <span className="tracking-wide">{title}</span>
        {position === "right" && icon}
      </span>
      {/* Shine sweep on hover */}
      <span className="absolute inset-[1.5px] rounded-full overflow-hidden pointer-events-none">
        <span
          className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"
          style={{
            background:
              "linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.15) 50%, transparent 65%)",
          }}
        />
      </span>
    </button>
  );
};

export default MagicButton;
