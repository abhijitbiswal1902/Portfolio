import { Award, Trophy, Star, Zap, Users, Megaphone, UserCheck } from 'lucide-react';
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
    title: '2nd Prize, HackAventus 2024',
    description: 'Achieved second place in HackAventus 2024, a competitive hackathon.',
    icon: <Trophy className="h-10 w-10 text-accent" />,
    date: '2024',
  },
  {
    id: '2',
    title: '1st Place, Web3.0 Competition',
    description: 'Secured first place in the Web3.0 competition for the "Community of Gamerz" project.',
    icon: <Award className="h-10 w-10 text-accent" />,
    date: 'Undated', 
  },
  {
    id: '3',
    title: 'Hosted Recursive 2024',
    description: 'Successfully hosted Recursive 2024, a 24-hour national-level hackathon at DSCE.',
    icon: <Megaphone className="h-10 w-10 text-accent" />,
    date: '2024',
  },
  {
    id: '4',
    title: 'Organized Clash of Code 2023',
    description: 'Organized Clash of Code 2023, managing over 300 coders.',
    icon: <Users className="h-10 w-10 text-accent" />,
    date: '2023',
  },
   {
    id: '5',
    title: 'Marketing Lead, OSCODE DSCE Chapter',
    description: 'Serving as the Marketing Lead for the OSCODE DSCE chapter.',
    icon: <UserCheck className="h-10 w-10 text-accent" />,
    date: '2023 - 2026',
  },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16 border border-primary/20 shadow-[0px_-3px_20px_0px_hsl(var(--accent)/0.7),_0px_0px_30px_0px_hsl(var(--primary)/0.4),_5px_5px_20px_-5px_hsl(35_100%_55%/0.6)] rounded-xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">Achievements & Participation</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Highlights of my recognitions, participations, and leadership roles.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
          {achievements.map((achievement) => (
            <Card key={achievement.id} className="bg-background shadow-lg border-border/70 hover:border-primary/50 transition-all duration-300 transform hover:scale-[1.02] flex flex-col">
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
              <CardContent className="space-y-3 flex-grow">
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
