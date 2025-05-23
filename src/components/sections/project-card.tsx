import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  dataAiHint: string;
  liveUrl?: string;
  codeUrl?: string;
  tags: string[];
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden rounded-lg shadow-xl bg-card border-border/70 hover:border-primary/50 transition-all duration-300 ease-in-out transform hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <div className="aspect-[16/10] w-full overflow-hidden">
          <Image
            src={project.imageUrl}
            alt={project.title}
            layout="fill"
            objectFit="cover"
            data-ai-hint={project.dataAiHint}
            className="transition-transform duration-500 hover:scale-105"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 space-y-3">
        <CardTitle className="text-2xl font-semibold text-primary">{project.title}</CardTitle>
        <CardDescription className="text-muted-foreground line-clamp-4 text-sm">{project.description}</CardDescription>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs border-primary/30 text-primary/90 bg-primary/10">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-6 border-t border-border/50 flex gap-3">
        {project.liveUrl && (
          <Button asChild variant="outline" size="sm" className="flex-1 border-accent text-accent hover:bg-accent/10 hover:text-accent">
            <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
            </Link>
          </Button>
        )}
        {project.codeUrl && (
          <Button asChild variant="ghost" size="sm" className="flex-1 text-muted-foreground hover:bg-secondary/50 hover:text-secondary-foreground">
            <Link href={project.codeUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" /> Source Code
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
