import { socialMedia } from "@/data/Contacts";
import MagicButton from "./ui/MagicButton";
import SectionReveal from "./ui/SectionReveal";
import { FaLocationArrow } from "react-icons/fa";

const Contact = () => {
  return (
    <footer id="contact" className="relative pt-32 pb-12">
      <div className="max-w-5xl mx-auto text-center">
        <SectionReveal>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-white/40 mb-4">
            <div className="w-8 h-px bg-white/20" />
            Contact
            <div className="w-8 h-px bg-white/20" />
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6">
            <span className="text-white">Let&apos;s build </span>
            <span className="text-gradient-purple">something great.</span>
          </h2>

          <p className="text-white/50 text-base md:text-lg max-w-xl mx-auto mb-12">
            I&apos;m open to internships, collaborations, and interesting
            conversations about AI, systems, and engineering. If you have a
            problem worth solving — let&apos;s talk.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <div className="relative inline-block">
            {/* Glow pedestal */}
            <div
              className="absolute inset-0 blur-3xl opacity-60 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(183,137,250,0.4), transparent 70%)",
              }}
            />
            <a
              href="https://www.linkedin.com/in/caddenchua/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative"
            >
              <MagicButton
                title="Reach Out"
                icon={<FaLocationArrow />}
                position="right"
              />
            </a>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.3}>
          <div className="grid grid-cols-3 gap-3 md:gap-4 max-w-md mx-auto mt-16">
            {socialMedia.map((profile) => (
              <div
                key={profile.id}
                className="gradient-border rounded-xl p-4 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-neon-purple"
              >
                <div className="scale-90">{profile.img}</div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>

      <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 px-4">
        <p className="text-xs md:text-sm text-white/30 font-mono">
          © 2025 Cadden Chua. Built with Next.js & Framer Motion.
        </p>
        <p className="text-xs text-white/30 font-mono flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          v2.0 · Enterprise redesign
        </p>
      </div>
    </footer>
  );
};

export default Contact;
