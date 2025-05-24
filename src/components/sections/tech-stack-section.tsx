import { Cpu, Braces, Palette, PenTool, GitFork, Github, TerminalSquare, Network, Database, Cloud, Smartphone, MonitorPlay } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const technologies = [
  { name: 'HTML', icon: <Braces className="h-10 w-10 text-accent" />, category: 'Languages & Frontend' },
  { name: 'CSS', icon: <Palette className="h-10 w-10 text-accent" />, category: 'Languages & Frontend' },
  { name: 'JavaScript', icon: <Braces className="h-10 w-10 text-accent" />, category: 'Languages & Frontend' },
  { name: 'React.js', icon: <Cpu className="h-10 w-10 text-accent" />, category: 'Languages & Frontend' },
  { name: 'Node.js', icon: <Network className="h-10 w-10 text-accent" />, category: 'Backend & Databases' },
  { name: 'Solidity', icon: <Braces className="h-10 w-10 text-accent" />, category: 'Languages & Blockchain' },
  { name: 'C', icon: <Braces className="h-10 w-10 text-accent" />, category: 'Languages' },
  { name: 'C++', icon: <Braces className="h-10 w-10 text-accent" />, category: 'Languages' },
  { name: 'MongoDB', icon: <Database className="h-10 w-10 text-accent" />, category: 'Backend & Databases' },
  { name: 'MySQL', icon: <Database className="h-10 w-10 text-accent" />, category: 'Backend & Databases' },
  { name: 'Canva', icon: <PenTool className="h-10 w-10 text-accent" />, category: 'UI/UX Design' },
  { name: 'Figma', icon: <PenTool className="h-10 w-10 text-accent" />, category: 'UI/UX Design' },
  { name: 'Android Studio', icon: <Smartphone className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
  { name: 'VS Code', icon: <TerminalSquare className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
  { name: 'Git', icon: <GitFork className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
  { name: 'GitHub', icon: <Github className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
  { name: 'Tailwind CSS', icon: <Palette className="h-10 w-10 text-accent" />, category: 'Frameworks & Libraries' },
  { name: 'FastAPI', icon: <Network className="h-10 w-10 text-accent" />, category: 'Backend & Databases' },
  { name: 'Ollama', icon: <Cpu className="h-10 w-10 text-accent" />, category: 'AI/ML Tools' },
  { name: 'Hardhat', icon: <MonitorPlay className="h-10 w-10 text-accent" />, category: 'Blockchain Tools' },
  { name: 'Ether.js', icon: <MonitorPlay className="h-10 w-10 text-accent" />, category: 'Blockchain Tools' },
  { name: 'AWS', icon: <Cloud className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
  { name: 'Docker', icon: <Cloud className="h-10 w-10 text-accent" />, category: 'Tools & Platforms' },
];

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16 border border-primary/20 shadow-[0px_-3px_20px_0px_hsl(var(--accent)/0.7),_0px_0px_30px_0px_hsl(var(--primary)/0.4),_5px_5px_20px_-5px_hsl(35_100%_55%/0.6)] rounded-xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">My Tech Stack</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            The tools and technologies I leverage to build innovative solutions.
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
          {technologies.map((tech) => (
            <Card 
              key={tech.name} 
              className="bg-card border-border/50 shadow-lg hover:shadow-primary/40 hover:scale-105 transition-all duration-300 ease-in-out transform flex flex-col items-center justify-center p-6 text-center h-full"
            >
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
