import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Send, FileText } from 'lucide-react';
import Link from 'next/link';

export default function AboutMeSection() {
  return (
    <section id="about" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16 border border-primary/20 shadow-[0px_-3px_20px_0px_hsl(var(--accent)/0.7),_0px_0px_30px_0px_hsl(var(--primary)/0.4),_5px_5px_20px_-5px_hsl(35_100%_55%/0.6)] rounded-xl">
        <div className="grid gap-12 md:grid-cols-3 items-start">
          <div className="md:col-span-1 flex flex-col items-center md:items-start">
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden shadow-xl border-4 border-primary/50 mb-6">
              <Image
                src="https://placehold.co/400x400.png"
                alt="Abhijit Biswal"
                layout="fill"
                objectFit="cover"
                data-ai-hint="professional portrait developer"
                className="transition-transform duration-500 hover:scale-110"
              />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-semibold text-primary mb-2">Education</h3>
              <p className="text-muted-foreground text-lg font-medium">Dayananda Sagar College of Engineering, Bangalore</p>
              <p className="text-muted-foreground">B.Tech in Computer Science Engineering (Expected 2026)</p>
              <p className="text-muted-foreground">CGPA: 8.82/10</p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6 text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">About Me</h2>
            <p className="text-muted-foreground leading-relaxed text-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:text-accent">
              I am a driven and enthusiastic B.Tech Computer Science student at Dayananda Sagar College of Engineering, with a strong foundation in full-stack development, AI/ML, and blockchain technologies. I am passionate about creating innovative and impactful solutions that leverage cutting-edge technology.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:text-accent">
              My experience includes developing AI-powered chatbots, building interactive web frontends, optimizing backend systems, and engineering secure blockchain applications. I thrive in collaborative environments and am always eager to learn and tackle new challenges to contribute to meaningful projects.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:text-accent">
              I am actively seeking opportunities to apply my skills in real-world scenarios and contribute to the advancement of technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-primary/40 transition-shadow">
                <Link href="#contact">
                  Get In Touch <Send className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 hover:text-primary shadow-md hover:shadow-primary/20 transition-shadow">
                <Link href="/Abhijit_Biswal_Resume.pdf" target="_blank" download>
                  Download CV <FileText className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
