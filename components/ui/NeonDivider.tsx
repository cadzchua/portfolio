import { cn } from "@/utils/cn";

interface NeonDividerProps {
  color?: "purple" | "cyan";
  className?: string;
}

export default function NeonDivider({
  color = "purple",
  className,
}: NeonDividerProps) {
  const viaColor =
    color === "purple" ? "via-purple" : "via-cyan";

  return (
    <div className={cn("relative w-full h-px my-16 overflow-visible", className)}>
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-r from-transparent to-transparent opacity-60",
          viaColor
        )}
      />
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-r from-transparent to-transparent blur-sm opacity-40",
          viaColor
        )}
      />
    </div>
  );
}
