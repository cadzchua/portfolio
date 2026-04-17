"use client";

import { WordRotator } from "./ui/WordRotator";
import MagicButton from "./ui/MagicButton";
import SectionReveal from "./ui/SectionReveal";
import TechMarquee from "./ui/TechMarquee";
import { IoNavigate } from "react-icons/io5";
import { FaGithub } from "react-icons/fa";

const stats = [
  { value: "4+", label: "Years coding" },
  { value: "10+", label: "Projects shipped" },
  { value: "NTU", label: "Computer Science" },
];

const Main = () => {
  return (
    <section id="aboutme" className="relative pt-28 pb-24 lg:pt-36 lg:pb-28">
      {/* Hero row: name + photo */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        <div className="flex flex-col items-start max-w-2xl">
          <SectionReveal delay={0}>
            <h1 className="text-[44px] leading-[1.05] md:text-6xl lg:text-7xl xl:text-[84px] font-bold tracking-tight text-white mb-6">
              Cadden
              <br />
              <span className="text-gradient-purple">Chua.</span>
            </h1>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-3 max-w-xl">
              I build{" "}
              <WordRotator
                words={["intelligent", "scalable", "thoughtful"]}
                duration={2000}
                className="text-gradient-cyan-purple font-semibold"
              />{" "}
              software — from AI pipelines to pixel-perfect interfaces.
            </p>
            <p className="text-sm md:text-base text-white/40 font-mono tracking-wide">
              Computer Science @ NTU · Based in Singapore
            </p>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="flex flex-wrap items-center gap-4 mt-10">
              <a href="#projects">
                <MagicButton
                  title="Show My Work"
                  icon={<IoNavigate className="text-base" />}
                  position="right"
                />
              </a>
              <a
                href="https://github.com/cadzchua"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MagicButton
                  variant="ghost"
                  title="GitHub"
                  icon={<FaGithub className="text-base" />}
                  position="left"
                />
              </a>
            </div>
          </SectionReveal>
        </div>

        {/* Portrait photo */}
        <SectionReveal delay={0.15}>
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            {/* Ambient glow */}
            <div
              className="absolute -inset-6 rounded-[2rem] opacity-60 blur-3xl pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(183,137,250,0.45) 0%, rgba(0,212,255,0.25) 100%)",
              }}
            />
            <div className="relative gradient-border rounded-[1.75rem] overflow-hidden animate-float-slow">
              <div className="relative aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.jpeg"
                  alt="Cadden Chua"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "right center" }}
                />
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>

      {/* Bio */}
      <SectionReveal delay={0.1}>
        <div className="relative z-10 max-w-3xl mt-20 lg:mt-24 space-y-5 text-white/70 text-base md:text-lg leading-relaxed">
          <p>
            Freshman at{" "}
            <span className="text-white font-semibold">
              Nanyang Technological University
            </span>
            , chasing the intersection of software engineering and AI. I build
            full-stack products end-to-end, compete in{" "}
            <span className="text-purple font-semibold">CTFs</span>, and spend
            an unhealthy amount of time learning new tools.
          </p>
          <p className="text-white/50 text-sm md:text-base">
            Looking to specialize in AI — it&apos;s genuinely fascinating that
            we&apos;re trying to mimic a biological brain in silicon. Outside
            of code: mobile games, PC gaming, staying fit.
          </p>
        </div>
      </SectionReveal>

      {/* Stats as proof points */}
      <SectionReveal delay={0.15}>
        <div className="relative z-10 mt-14 grid grid-cols-3 gap-6 max-w-2xl border-t border-white/5 pt-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl md:text-3xl font-bold text-gradient-purple">
                {stat.value}
              </div>
              <div className="text-xs text-white/50 mt-1 font-mono uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* Tech stack marquee */}
      <div className="relative z-10 mt-20">
        <SectionReveal>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-white/40 mb-6">
            <div className="w-8 h-px bg-white/20" />
            Stack
          </div>
        </SectionReveal>
        <TechMarquee />
      </div>
    </section>
  );
};

export default Main;
