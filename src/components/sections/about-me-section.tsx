import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

const skills = [
  'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Node.js', 
  'Python', 'HTML5 & CSS3', 'Tailwind CSS', 'Git & GitHub', 
  'REST APIs', 'GraphQL', 'Databases (SQL & NoSQL)', 'UI/UX Design Principles'
];

export default function AboutMeSection() {
  return (
    <section id="about" className="w-full py-16 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">About Me</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Passionate developer, lifelong learner, and creative problem solver.
          </p>
        </div>
        
        <div className="grid gap-12 md:grid-cols-5 items-start">
          <div className="md:col-span-2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-xl border-4 border-primary">
              <Image
                src="https://placehold.co/400x400.png"
                alt="Your Name"
                layout="fill"
                objectFit="cover"
                data-ai-hint="professional portrait"
                className="transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">Hello, I&apos;m [Your Name]</h3>
              <p className="text-muted-foreground leading-relaxed">
                I am a dedicated and results-oriented software developer with a passion for building intuitive and efficient web applications. With a strong foundation in modern web technologies, I thrive in collaborative environments and continuously seek opportunities to learn and grow. My goal is to leverage my skills to create meaningful digital experiences that solve real-world problems.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-3">
                When I&apos;m not coding, I enjoy [Your Hobby 1], [Your Hobby 2], and exploring new technologies.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-foreground mb-3">My Skills</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="default" className="text-sm bg-primary/80 hover:bg-primary text-primary-foreground">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3 pt-4">
              <Button asChild variant="outline">
                <Link href="mailto:your.email@example.com">
                  <Mail className="mr-2 h-4 w-4" /> Email Me
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" /> GitHub
                </Link>
              </Button>
              <Button asChild>
                <Link href="/path-to-your-resume.pdf" target="_blank" download>
                  <Download className="mr-2 h-4 w-4" /> Download CV
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
