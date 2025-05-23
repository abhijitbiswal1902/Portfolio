import ProjectCard, { type Project } from './project-card';

const projectsData: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce platform with product listings, user authentication, cart functionality, and a Stripe integration for payments. Built with Next.js, Tailwind CSS, and Firebase.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'online store shopping',
    liveUrl: '#',
    codeUrl: '#',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Firebase', 'Stripe'],
  },
  {
    id: '2',
    title: 'AI Powered Content Summarizer',
    description: 'A web application that uses AI (Gemini API) to summarize long articles or text inputs. Features a clean interface and options for summary length.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'artificial intelligence text',
    liveUrl: '#',
    codeUrl: '#',
    tags: ['React', 'Genkit', 'Gemini API', 'Node.js', 'ShadCN UI'],
  },
  {
    id: '3',
    title: 'Real-time Collaborative Whiteboard',
    description: 'A collaborative whiteboard application allowing multiple users to draw and share ideas in real-time. Implemented using WebSockets and React.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'collaboration tool drawing',
    liveUrl: '#',
    tags: ['React', 'WebSockets', 'Node.js', 'Canvas API'],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Here are some of the projects I&apos;ve worked on, showcasing my skills and passion for development.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
