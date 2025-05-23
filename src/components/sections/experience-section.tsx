import { Briefcase, CalendarDays } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string[];
  logo?: string; // Optional: path to company logo or placeholder
}

const experiences: ExperienceItem[] = [
  {
    role: 'Senior Full Stack Developer',
    company: 'Tech Solutions Inc.',
    duration: 'Jan 2022 - Present',
    description: [
      'Led the development of scalable web applications using React, Node.js, and Python.',
      'Collaborated with cross-functional teams to define, design, and ship new features.',
      'Mentored junior developers and conducted code reviews to maintain high-quality standards.',
      'Implemented CI/CD pipelines for automated testing and deployment.',
    ],
    logo: 'https://placehold.co/40x40.png', // Replace with actual logo or remove
  },
  {
    role: 'Software Engineer',
    company: 'Innovatech Ltd.',
    duration: 'Jun 2019 - Dec 2021',
    description: [
      'Developed and maintained client-side and server-side applications.',
      'Worked on API design and integration with third-party services.',
      'Participated in agile development processes, including sprint planning and daily stand-ups.',
      'Contributed to improving application performance and user experience.',
    ],
    logo: 'https://placehold.co/40x40.png',
  },
  {
    role: 'Junior Web Developer',
    company: 'WebCrafters Co.',
    duration: 'Jul 2018 - May 2019',
    description: [
      'Assisted in building responsive websites using HTML, CSS, and JavaScript.',
      'Gained experience with version control systems like Git.',
      'Supported senior developers in various development tasks and bug fixing.',
    ],
    logo: 'https://placehold.co/40x40.png',
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">Work Experience</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            My professional journey and key contributions in various roles.
          </p>
        </div>

        <div className="relative space-y-12">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-border/70 transform md:-translate-x-1/2 hidden sm:block"></div>

          {experiences.map((exp, index) => (
            <div key={index} className="relative sm:pl-8 md:pl-0">
              <div className="sm:flex items-start md:items-center group">
                {/* Dot on the timeline */}
                <div className="hidden sm:block absolute left-0 md:left-1/2 top-1 w-5 h-5 bg-primary rounded-full border-4 border-background shadow-md transform -translate-x-1/2 -translate-y-0 md:-translate-y-1/2 z-10"></div>
                
                <Card className={`w-full md:w-[calc(50%-2rem)] bg-card shadow-lg border-border/70 mb-6 sm:mb-0 ${index % 2 === 0 ? 'md:ml-auto md:mr-0' : 'md:mr-auto md:ml-0'} hover:border-primary/50 transition-colors`}>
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
      </div>
    </section>
  );
}
