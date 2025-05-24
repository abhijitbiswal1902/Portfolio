
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowDown, FileText, Send, Linkedin, Github, Mail } from 'lucide-react';
import React from 'react'; // Added React for React.Fragment

export default function HeroSection() {
  const headingText = "Abhijit Biswal";
  const subheadingText = "Full Stack Developer";

  const renderHighlightedText = (text: string) => {
    return text.split(' ').map((word, index, arr) => (
      <React.Fragment key={`${word}-${index}`}>
        <span className="inline-block hover:text-accent transition-colors duration-200 ease-in-out cursor-default">
          {word}
        </span>
        {index < arr.length - 1 ? ' ' : ''}
      </React.Fragment>
    ));
  };

  return (
    <section 
      id="hero" 
      className="w-full min-h-screen flex flex-col justify-center items-center relative py-16 md:py-24 lg:py-32 overflow-hidden starry-night"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
        poster="https://placehold.co/1920x1080.png" // Optional: a poster image while video loads
      >
        {/* 
          IMPORTANT: 
          1. Create a 'videos' folder in your 'public' directory.
          2. Place your video file (e.g., 'abstract_neon_tunnel.mp4') in 'public/videos/'.
          3. If your video file is named differently, update the src path below.
        */}
        <source src="/videos/abstract_neon_tunnel.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16 text-center relative z-10 border border-primary/30 shadow-[0_0_15px_3px_hsl(var(--primary)/0.4),_0_0_5px_1px_hsl(var(--accent)/0.4)] rounded-xl bg-background/50 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold tracking-tight text-primary sm:text-6xl md:text-7xl lg:text-8xl opacity-0 animate-fade-in-slide-up">
            {renderHighlightedText(headingText)}
          </h1>
          <p className="mt-4 text-2xl font-medium text-foreground/90 sm:text-3xl opacity-0 animate-fade-in-slide-up-delay-200">
            {renderHighlightedText(subheadingText)}
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl max-w-xl mx-auto opacity-0 animate-fade-in-slide-up-delay-400">
            Aspiring Full Stack Developer with a passion for building innovative solutions and leveraging technology to solve real-world problems. Experienced in AI/ML and blockchain technologies.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-x-6 opacity-0 animate-fade-in-slide-up-delay-600">
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary shadow-lg hover:shadow-primary/30 transition-all duration-300 ease-in-out transform hover:scale-105">
              <Link href="/Abhijit_Biswal_Resume.pdf" target="_blank" rel="noopener noreferrer">
                View Resume <FileText className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/50 transition-all duration-300 ease-in-out transform hover:scale-105">
              <Link href="#contact">
                Contact Me <Send className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 flex justify-center gap-6 opacity-0 animate-fade-in-slide-up-delay-800">
            <Link href="https://github.com/abhijitbiswal1902" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="h-7 w-7" />
            </Link>
            <Link href="https://linkedin.com/in/abhijit-biswal" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="h-7 w-7" />
            </Link>
            <Link href="mailto:abhijitbiswal1902@gmail.com" aria-label="Email Me" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail className="h-7 w-7" />
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:block opacity-0 animate-fade-in-slide-up-delay-1000">
        <Link href="#about" aria-label="Scroll to About Me section">
          <ArrowDown className="h-8 w-8 text-muted-foreground animate-bounce hover:text-primary" />
        </Link>
      </div>
    </section>
  );
}
