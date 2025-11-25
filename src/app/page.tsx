import HeroSection from "../components/sections/Hero";
import AboutSection from "../components/sections/About";
import ProjectsSection from "../components/sections/Projects";
import SkillsSection from "../components/sections/Skills";
import ContactSection from "../components/sections/Contact";

export default function Home() {
  return (
    <div className="font-sans dark:bg-black">
      {/* Hero Section */}
      <section className="relative bg-zinc-50 dark:bg-black">
        <HeroSection />
      </section>

      {/* About Section */}
      <section className="relative bg-muted/5 dark:bg-muted/10 py-24 md:py-32">
        <AboutSection />
      </section>

      {/* Projects Section */}
      <section className="relative bg-background dark:bg-zinc-900 py-24 md:py-32">
        <ProjectsSection />
      </section>

      {/* Skills Section */}
      <section className="relative bg-muted/10 dark:bg-zinc-800 py-24 md:py-32">
        <SkillsSection />
      </section>

      {/* Contact Section */}
      <section className="relative bg-background/30 dark:bg-zinc-900 py-24 md:py-32">
        <ContactSection />
      </section>
    </div>
  );
}
