import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Send, FileText } from 'lucide-react';
import Link from 'next/link';

export default function AboutMeSection() {
  return (
    <section id="about" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-3 items-center">
          <div className="md:col-span-1 flex justify-center md:justify-start">
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden shadow-xl border-4 border-primary/50">
              <Image
                src="https://placehold.co/400x400.png"
                alt="Rohan Naik"
                layout="fill"
                objectFit="cover"
                data-ai-hint="professional portrait"
                className="transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-6 text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">About Me</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I am a passionate Full Stack Developer with a knack for creating dynamic and responsive web applications. With a strong foundation in JavaScript, React, Next.js, and Node.js, I enjoy tackling complex challenges and building intuitive user interfaces.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              My journey in tech is driven by a constant desire to learn and innovate. I thrive in collaborative environments and am always eager to explore new technologies to deliver high-quality, impactful solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              When I&apos;m not coding, I enjoy exploring new tech trends, contributing to open-source projects, and [Your Hobby].
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-primary/40 transition-shadow">
                <Link href="#contact">
                  Get In Touch <Send className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 hover:text-primary shadow-md hover:shadow-primary/20 transition-shadow">
                <Link href="/resume.pdf" target="_blank" download>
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
