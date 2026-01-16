import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CursorGlow } from "@/components/CursorGlow";
import { portfolioData } from "@/data/portfolio";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>{portfolioData.personal.name} | Software Engineering Portfolio</title>
        <meta
          name="description"
          content={`${portfolioData.personal.name} - ${portfolioData.education.degree} student at ${portfolioData.education.institution} with ${portfolioData.education.gpa} GPA. Experienced in deep learning, automation, and full-stack development.`}
        />
        <meta property="og:title" content={`${portfolioData.personal.name} | Software Engineering Portfolio`} />
        <meta
          property="og:description"
          content={`${portfolioData.education.degree} student at ${portfolioData.education.institution}. Building impactful software solutions.`}
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://mohamedaminebessrour.dev" />
      </Helmet>

      <div className="relative min-h-screen bg-background">
        {/* Noise overlay */}
        <div className="noise-overlay" />
        
        {/* Cursor glow effect */}
        <CursorGlow />

        {/* Navigation */}
        <Navbar />

        {/* Main content */}
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Index;
