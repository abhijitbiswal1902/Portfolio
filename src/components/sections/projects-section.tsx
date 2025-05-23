import ProjectCard, { type Project } from './project-card';

const projects: Project[] = [
  {
    id: '1',
    title: 'Creative Agency Website',
    description: 'A sleek and modern website for a creative agency, showcasing their portfolio and services. Built with Next.js and Tailwind CSS for a responsive and performant user experience.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'web design agency',
    liveUrl: '#',
    codeUrl: '#',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'UI/UX'],
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A collaborative task management application designed to improve team productivity. Features include real-time updates, Kanban boards, and progress tracking.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'software interface productivity',
    liveUrl: '#',
    codeUrl: '#',
    tags: ['React', 'Firebase', 'Material UI', 'Collaboration'],
  },
  {
    id: '3',
    title: 'AI Powered Blog Platform',
    description: 'A blogging platform that leverages AI to assist writers with content generation, SEO optimization, and topic suggestions. Focuses on a clean writing experience.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'artificial intelligence writing',
    liveUrl: '#',
    tags: ['Python', 'Django', 'OpenAI API', 'NLP'],
  },
   {
    id: '4',
    title: 'Mobile Fitness Tracker',
    description: 'A cross-platform mobile app for tracking fitness activities, setting goals, and connecting with friends. Includes GPS tracking and personalized workout plans.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'mobile app fitness',
    codeUrl: '#',
    tags: ['React Native', 'GraphQL', 'Node.js', 'HealthKit'],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">Featured Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A selection of my work that demonstrates my skills and passion for creating innovative solutions.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
