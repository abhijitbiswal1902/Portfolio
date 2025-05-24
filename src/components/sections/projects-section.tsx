
import Image from 'next/image';

interface FeatureProject {
  id: string;
  title: string;
  shortDescription: string;
  imageUrl: string;
  dataAiHint: string;
}

// Adapted from existing projects and experience for the new 2x2 layout
const featureProjectsData: FeatureProject[] = [
  {
    id: '1',
    title: 'Community of Gamerz',
    shortDescription: 'Blockchain-powered platform for transparent gamer skill showcasing and E-Sports recruitment.',
    imageUrl: 'https://placehold.co/600x375.png', // Aspect ratio 16:10
    dataAiHint: 'blockchain gaming esports',
  },
  {
    id: '2',
    title: 'Instant Arogya',
    shortDescription: 'Quick-commerce for medicine delivery, lab tests, and emergency ambulance services.',
    imageUrl: 'https://placehold.co/600x375.png',
    dataAiHint: 'healthcare ecommerce medicine',
  },
  {
    id: '3',
    title: 'FleetSync System',
    shortDescription: 'Fleet management for resource optimization, cost reduction, and real-time vehicle tracking.',
    imageUrl: 'https://placehold.co/600x375.png',
    dataAiHint: 'fleet management logistics',
  },
  {
    id: '4',
    title: 'AI-Powered Chatbot',
    shortDescription: 'Developed an AI chatbot using LLMs (Ollama) and FastAPI for enhanced user interaction and support.',
    imageUrl: 'https://placehold.co/600x375.png',
    dataAiHint: 'ai chatbot llm',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16 rounded-xl border border-primary/20 shadow-[0px_0px_15px_2px_hsl(var(--accent)/0.7),_0px_0px_30px_5px_hsl(var(--primary)/0.4),_5px_5px_20px_-5px_hsl(35_100%_55%/0.6)]">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Featured Projects & Capabilities
          </h2>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground sm:text-xl">
            Showcasing my ability to conceptualize, design, and develop impactful solutions across various domains.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featureProjectsData.map((project) => (
            <div 
              key={project.id} 
              className="bg-background rounded-lg overflow-hidden shadow-lg border border-border/50 flex flex-col transition-all duration-300 hover:shadow-primary/30 hover:border-primary/40"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={project.dataAiHint}
                  className="transition-transform duration-500 group-hover:scale-105" // Group hover if parent is group
                />
                 {/* Optional: Add a subtle gradient overlay if needed, like in the example */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-2xl font-semibold text-accent mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
