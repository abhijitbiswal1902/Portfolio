import { Cpu, Braces, Palette, PenTool, GitFork, Github, TerminalSquare, Network, Database, Cloud } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const technologies = [
  { name: 'JavaScript (ES6+)', icon: <Braces className="h-10 w-10 text-accent" />, category: 'Languages & Frontend' },
  { name: 'TypeScript', icon: <Braces className="h-10 w-10 text-accent" />, category: 'Languages & Frontend' },
  { name: 'React', icon: <Cpu className="h-10 w-10 text-accent" />, category: 'Languages & Frontend' },
  { name: 'Next.js', icon: <Network className="h-10 w-10 text-accent" />, category: 'Languages & Frontend' },
  { name: 'HTML5 & CSS3', icon: <Palette className="h-10 w-10 text-accent" />, category: 'Languages & Frontend' },
  { name: 'Tailwind CSS', icon: <Palette className="h-10 w-10 text-accent" />, category: 'Frameworks & Libraries' },
  { name: 'Node.js', icon: <Cpu className="h-10 w-10 text-accent" />, category: 'Backend & Databases' },
  { name: 'Python', icon: <Braces className="h-10 w-10 text-accent" />, category: 'Backend & Databases' },
  { name: 'Git', icon: <GitFork className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
  { name: 'GitHub', icon: <Github className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
  { name: 'Databases (SQL & NoSQL)', icon: <Database className="h-10 w-10 text-accent" />, category: 'Backend & Databases' },
  { name: 'Cloud Platforms (Firebase/AWS/Azure)', icon: <Cloud className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
  { name: 'VS Code', icon: <TerminalSquare className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
  { name: 'Figma', icon: <PenTool className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
];

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">My Tech Stack</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A glimpse into the tools and technologies I use to build modern web applications.
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {technologies.map((tech) => (
            <Card key={tech.name} className="bg-card border-border/50 shadow-lg hover:shadow-primary/20 transition-shadow duration-300 flex flex-col items-center justify-center p-6 text-center">
              <div className="mb-4 p-3 bg-primary/10 rounded-full">
                {tech.icon}
              </div>
              <p className="text-sm font-medium text-card-foreground">{tech.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
