import { Award, Trophy, Star, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  date?: string;
  link?: string;
  linkText?: string;
}

const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Innovation Award 2023',
    description: 'Recognized for developing a novel AI-powered solution that improved process efficiency by 30%.',
    icon: <Trophy className="h-10 w-10 text-accent" />,
    date: 'October 2023',
    link: '#',
    linkText: 'Read More',
  },
  {
    id: '2',
    title: 'Top Performer Q2 2023',
    description: 'Achieved highest performance metrics for project delivery and client satisfaction in the second quarter.',
    icon: <Star className="h-10 w-10 text-accent" />,
    date: 'July 2023',
  },
  {
    id: '3',
    title: 'Hackathon Winner - "Future of Web"',
    description: 'Led a team to first place in a 24-hour hackathon, developing a prototype for a decentralized social media platform.',
    icon: <Zap className="h-10 w-10 text-accent" />,
    date: 'March 2023',
    link: '#',
    linkText: 'View Project',
  },
  {
    id: '4',
    title: 'Certified Kubernetes Administrator (CKA)',
    description: 'Successfully completed the CKA certification, demonstrating expertise in Kubernetes administration and operations.',
    icon: <Award className="h-10 w-10 text-accent" />,
    date: 'December 2022',
    link: '#', // Link to certificate if available
    linkText: 'Verify',
  },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">Achievements & Awards</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Highlights of my professional recognitions and accomplishments.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
          {achievements.map((achievement) => (
            <Card key={achievement.id} className="bg-background shadow-lg border-border/70 hover:border-primary/50 transition-all duration-300 transform hover:scale-[1.02]">
              <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                 {achievement.icon}
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl text-accent">{achievement.title}</CardTitle>
                  {achievement.date && (
                    <p className="text-xs text-muted-foreground mt-1">{achievement.date}</p>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <CardDescription className="text-sm text-card-foreground/80">{achievement.description}</CardDescription>
                {achievement.link && achievement.linkText && (
                  <Button asChild variant="link" size="sm" className="p-0 text-accent hover:text-primary">
                    <Link href={achievement.link} target="_blank" rel="noopener noreferrer">
                      {achievement.linkText} &rarr;
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
