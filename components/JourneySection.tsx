"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

const steps = [
  {
    number: "01",
    kicker: "Discovery",
    headline: "I find the problem.",
    subtext:
      "Every project starts with a real question. I dig into the domain, talk to users, and understand constraints before writing a line of code.",
    visualType: "terminal" as const,
  },
  {
    number: "02",
    kicker: "Architecture",
    headline: "I design the system.",
    subtext:
      "Clean separation of concerns. Scalable data pipelines. AI where it adds genuine value — not as a buzzword.",
    visualType: "diagram" as const,
  },
  {
    number: "03",
    kicker: "Execution",
    headline: "I build and ship.",
    subtext:
      "Full-stack, from Kafka streams to React interfaces. Real products deployed to real users, not toy demos.",
    visualType: "code" as const,
  },
  {
    number: "04",
    kicker: "Iteration",
    headline: "I keep shipping.",
    subtext:
      "Perpetual tinkerer. CTF competitor. I optimize, refactor, and learn — every release is better than the last.",
    visualType: "metrics" as const,
  },
];

function VisualTerminal() {
  const lines = [
    { text: "> who is the user?", c: "text-white/50" },
    { text: "> what hurts today?", c: "text-white/50" },
    { text: "> where's the data?", c: "text-white/50" },
    { text: "▸ analyzing domain...", c: "text-cyan" },
    { text: "✓ scope defined", c: "text-emerald-400" },
  ];
  return (
    <div className="w-full max-w-md gradient-border rounded-2xl p-6 font-mono text-sm">
      <div className="flex items-center gap-1.5 mb-4 pb-3 border-b border-white/5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        <span className="ml-2 text-xs text-white/30">discovery.log</span>
      </div>
      {lines.map((l, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12, duration: 0.3 }}
          className={`leading-7 ${l.c}`}
        >
          {l.text}
        </motion.div>
      ))}
    </div>
  );
}

function VisualDiagram() {
  const nodes = [
    { label: "Client", sub: "React · Next.js" },
    { label: "API", sub: "Flask · gRPC" },
    { label: "AI Layer", sub: "PyTorch · HF" },
  ];
  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-sm">
      {nodes.map((n, i) => (
        <div key={n.label} className="flex flex-col items-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.12 }}
            className="w-full gradient-border rounded-xl px-5 py-3.5"
          >
            <div className="text-base font-semibold text-white">{n.label}</div>
            <div className="text-xs text-white/40 font-mono mt-0.5">{n.sub}</div>
          </motion.div>
          {i < nodes.length - 1 && (
            <div className="relative w-px h-6 my-1">
              <div className="absolute inset-0 bg-gradient-to-b from-purple to-cyan" />
              <motion.div
                animate={{ y: [0, 22] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                className="absolute w-px h-2.5 bg-white"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function VisualCode() {
  const lines = [
    { text: "$ git push origin main", c: "text-white/60" },
    { text: "▸ Building production bundle...", c: "text-cyan" },
    { text: "✓ Compiled successfully (2.1s)", c: "text-emerald-400" },
    { text: "✓ 12 pages prerendered", c: "text-emerald-400" },
    { text: "✓ Deployed to vercel.app", c: "text-emerald-400" },
    { text: "→ https://yoursite.com", c: "text-purple-100" },
  ];
  return (
    <div className="w-full max-w-md gradient-border rounded-2xl p-6 font-mono text-sm">
      <div className="flex items-center gap-1.5 mb-4 pb-3 border-b border-white/5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        <span className="ml-2 text-xs text-white/30">deploy.sh</span>
      </div>
      {lines.map((l, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.15 }}
          className={`leading-7 ${l.c}`}
        >
          {l.text}
        </motion.div>
      ))}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="inline-block w-2 h-4 bg-purple align-middle mt-1"
      />
    </div>
  );
}

function VisualMetrics() {
  const metrics = [
    { label: "Performance", value: 98, color: "#B789FA" },
    { label: "Accessibility", value: 100, color: "#00D4FF" },
    { label: "Best Practices", value: 100, color: "#B789FA" },
    { label: "SEO", value: 95, color: "#00D4FF" },
  ];
  return (
    <div className="w-full max-w-md gradient-border rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <span className="text-sm font-semibold text-white">Lighthouse</span>
        <span className="text-xs font-mono text-emerald-400">● LIVE</span>
      </div>
      {metrics.map((m, i) => (
        <div key={m.label}>
          <div className="flex justify-between text-sm mb-1.5">
            <span className="text-white/70">{m.label}</span>
            <span className="font-mono text-white font-semibold">{m.value}</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${m.value}%` }}
              transition={{ delay: i * 0.12, duration: 0.9, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${m.color}, #ffffff)`,
                boxShadow: `0 0 12px ${m.color}80`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

const visuals = {
  terminal: VisualTerminal,
  diagram: VisualDiagram,
  code: VisualCode,
  metrics: VisualMetrics,
};

export default function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Each step owns 1/steps.length of the scroll range. Clamp to valid bounds.
    const step = Math.min(
      Math.max(0, Math.floor(latest * steps.length)),
      steps.length - 1
    );
    setActiveStep(step);
  });

  const Visual = visuals[steps[activeStep].visualType];
  const current = steps[activeStep];

  return (
    <section
      id="journey"
      ref={containerRef}
      style={{ height: `${steps.length * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Section header — always visible */}
        <div className="absolute top-24 left-0 right-0 z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-white/40 mb-3">
              <div className="w-8 h-px bg-white/20" />
              How I work
              <div className="w-8 h-px bg-white/20" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              <span className="text-white">A process, </span>
              <span className="text-gradient-purple">not a sprint.</span>
            </h2>
          </motion.div>
        </div>

        {/* Step rail (right) */}
        <div className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 z-20">
          <div className="flex flex-col gap-5">
            {steps.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  const el = containerRef.current;
                  if (!el) return;
                  const total = el.offsetHeight - window.innerHeight;
                  const target = el.offsetTop + (i / steps.length) * total + 10;
                  window.scrollTo({ top: target, behavior: "smooth" });
                }}
                className="group flex items-center gap-3 cursor-pointer"
              >
                <span
                  className={`text-xs font-mono transition-all duration-300 ${
                    activeStep === i
                      ? "text-purple"
                      : "text-white/30 group-hover:text-white/60"
                  }`}
                >
                  {s.number}
                </span>
                <div
                  className={`h-px transition-all duration-500 ${
                    activeStep === i
                      ? "w-14 bg-purple"
                      : activeStep > i
                      ? "w-6 bg-purple/50"
                      : "w-6 bg-white/15 group-hover:bg-white/30"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Active step — crossfade */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pr-24 lg:pr-32">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.3,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
            >
              {/* Left: Text */}
              <div className="relative">
                <div
                  className="absolute -top-14 -left-2 text-[120px] lg:text-[160px] font-bold leading-none select-none pointer-events-none opacity-60"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(183,137,250,0.14) 0%, transparent 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {current.number}
                </div>
                <div className="relative">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-purple mb-4">
                    <div className="w-8 h-px bg-purple" />
                    {current.kicker}
                  </div>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 tracking-tight">
                    {current.headline}
                  </h3>
                  <p className="text-base md:text-lg text-white/60 leading-relaxed max-w-lg">
                    {current.subtext}
                  </p>
                </div>
              </div>

              {/* Right: Visual */}
              <div className="flex items-center justify-center min-h-[240px] lg:min-h-[320px]">
                <Visual />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
