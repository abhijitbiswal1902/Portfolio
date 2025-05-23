import { Briefcase, CalendarDays, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string[];
  logo?: string; // Optional: path to company logo or placeholder
}

const experiences: ExperienceItem[] = [
  {
    role: 'AI-ML Research Intern',
    company: 'DRDO',
    duration: 'March 2025 - Present', // As per resume, user may need to verify if this future date is intended
    location: 'Bengaluru, India',
    description: [
      'Developed an AI chatbot with LLMs using Ollama and FastAPI, reduced response latency by 30% and optimized API throughput by 20%.',
      'Built an interactive frontend in React.js for a seamless user experience.',
      'Optimized backend communication by integrating FastAPI with the Ollama model, improving data processing efficiency by 35%.',
      'Enhanced chatbot storage and retrieval with a custom database, reducing query response time by 50%.',
    ],
    logo: 'https://placehold.co/40x40.png', 
    // data-ai-hint for logo: "research organization logo"
  },
  // Add more experiences here if available in the future
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">Work Experience</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            My professional journey and key contributions.
          </p>
        </div>

        {experiences.length > 0 ? (
          <div className="relative space-y-12">
            {/* Vertical line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-border/70 transform md:-translate-x-1/2 hidden sm:block"></div>

            {experiences.map((exp, index) => (
              <div key={index} className="relative sm:pl-8 md:pl-0">
                <div className="sm:flex items-start md:items-center group">
                  {/* Dot on the timeline */}
                  <div className="hidden sm:block absolute left-0 md:left-1/2 top-1 w-5 h-5 bg-primary rounded-full border-4 border-background shadow-md transform -translate-x-1/2 -translate-y-0 md:-translate-y-1/2 z-10"></div>
                  
                  <Card className={`w-full md:w-[calc(50%-2rem)] bg-card shadow-lg border-border/70 mb-6 sm:mb-0 ${experiences.length === 1 ? 'md:mx-auto' : (index % 2 === 0 ? 'md:ml-auto md:mr-0' : 'md:mr-auto md:ml-0')} hover:border-primary/50 transition-colors`}>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                         <CardTitle className="text-xl sm:text-2xl text-accent">{exp.role}</CardTitle>
                         {/* Optional logo here if needed */}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Briefcase className="mr-2 h-4 w-4" />
                        <span>{exp.company}</span>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <CalendarDays className="mr-2 h-4 w-4" />
                        <span>{exp.duration}</span>
                      </div>
                       <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <MapPin className="mr-2 h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside space-y-2 text-sm text-card-foreground/80">
                        {exp.description.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">No work experience listed yet.</p>
        )}
      </div>
    </section>
  );
}
