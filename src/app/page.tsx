import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import AboutMeSection from '@/components/sections/about-me-section';
import TechStackSection from '@/components/sections/tech-stack-section';
import ProjectsSection from '@/components/sections/projects-section';
import ExperienceSection from '@/components/sections/experience-section';
import AchievementsSection from '@/components/sections/achievements-section';
import ContactFormSection from '@/components/sections/contact-form-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <div className="relative z-[5] bg-background"> {/* Container for subsequent sections */}
          <AboutMeSection />
          <TechStackSection />
          <ProjectsSection />
          <ExperienceSection />
          <AchievementsSection />
          <ContactFormSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
