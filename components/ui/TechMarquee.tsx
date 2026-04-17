"use client";

import { categories } from "@/data/Aboutme";

const allTech = categories.flatMap((c) => c.items);

const Row = ({ items, reverse = false }: { items: typeof allTech; reverse?: boolean }) => (
  <div
    className="flex gap-4 whitespace-nowrap"
    style={{
      animation: `marquee 40s linear infinite`,
      animationDirection: reverse ? "reverse" : "normal",
    }}
  >
    {[...items, ...items].map((item, i) => (
      <div
        key={`${item.name}-${i}`}
        className="flex items-center gap-3 px-4 py-2.5 rounded-xl gradient-border flex-shrink-0"
      >
        <div className="w-7 h-7 flex-shrink-0 rounded-md bg-slate-200 flex items-center justify-center p-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-contain"
          />
        </div>
        <span className="text-sm font-medium text-white/80">{item.name}</span>
      </div>
    ))}
  </div>
);

export default function TechMarquee() {
  const half = Math.ceil(allTech.length / 2);
  const rowA = allTech.slice(0, half);
  const rowB = allTech.slice(half);

  return (
    <div
      className="relative w-full overflow-hidden space-y-4 py-2"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
