import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";
import SectionReveal from "./ui/SectionReveal";
import { items } from "@/data/GridData";

const Grid = () => {
  return (
    <section id="projects" className="relative py-32">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-white/40 mb-4">
              <div className="w-8 h-px bg-white/20" />
              Work
              <div className="w-8 h-px bg-white/20" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="text-white">Selected </span>
              <span className="text-gradient-purple">projects.</span>
            </h2>
            <p className="text-white/50 text-base md:text-lg mt-5 max-w-xl mx-auto">
              A small collection of things I&apos;ve built — full-stack apps,
              visualization tools, and data pipelines.
            </p>
          </div>
        </SectionReveal>
        <BentoGrid>
          {items.map((item, i) => (
            <SectionReveal
              key={i}
              delay={i * 0.1}
              className={i === 1 || i === 2 ? "md:col-span-2" : ""}
            >
              <BentoGridItem
                title={item.title}
                description={item.description}
                header={item.header}
                icon={item.icon}
                iconLink={item.iconLink}
                className="h-full"
              />
            </SectionReveal>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
};

export default Grid;
