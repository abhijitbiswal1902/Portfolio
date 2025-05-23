import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import ProjectsSection from '@/components/sections/projects-section';
import AboutMeSection from '@/components/sections/about-me-section';
import ContactFormSection from '@/components/sections/contact-form-section';
import AiAssistantSection from '@/components/sections/ai-assistant-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ProjectsSection />
        <AboutMeSection />
        <AiAssistantSection />
        <ContactFormSection />
      </main>
      <Footer />
    </div>
  );
}
