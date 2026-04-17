import Contact from "@/components/Contact";
import Grid from "@/components/Grid";
import Main from "@/components/Main";
import JourneySection from "@/components/JourneySection";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import CursorGlow from "@/components/ui/CursorGlow";
import ScrollProgress from "@/components/ui/ScrollProgress";
import GradientOrbs from "@/components/ui/GradientOrbs";
import GridBackground from "@/components/ui/GridBackground";
import { navItems } from "@/data/NavBar";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050510]">
      {/* Ambient background layers */}
      <GridBackground />
      <GradientOrbs />
      <CursorGlow />
      <ScrollProgress />

      {/* Page shell */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10">
        <FloatingNav navItems={navItems} />
        <Main />
        <JourneySection />
        <Grid />
        <Contact />
      </div>
    </main>
  );
}
