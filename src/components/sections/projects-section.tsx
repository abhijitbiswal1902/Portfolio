
import Image from 'next/image';
import { Github } from 'lucide-react';

interface FeatureProject {
  id: string;
  title: string;
  shortDescription: string;
  imageUrl: string; // This will be overridden by specific placeholder URLs
  codeUrl?: string; // Optional URL to the project's code repository (e.g., GitHub)
  dataAiHint: string;
}

// Original data, will take the first 5 for the new layout
const allProjectsData: FeatureProject[] = [
  {
    id: '1',
    title: 'Ollama Chatbot V2',
    shortDescription: 'Allow users to upload pdf and excel files to extract data and process custom queries.', // Changed from 'Blockchain-powered platform for transparent gamer skill showcasing and E-Sports recruitment.'
    imageUrl: 'https://placehold.co/600x375.png', 
    codeUrl: 'https://github.com/abhijitbiswal1902/ollamaChatBot3', // Example GitHub URL // Changed
    dataAiHint: 'blockchain gaming esports', // Changed
  },
  {
    id: '2',
    title: 'Instant Arogya (Support)',
    shortDescription: 'Quick-commerce for medicine delivery, lab tests, and emergency ambulance services.',
    imageUrl: 'https://placehold.co/600x375.png', 
    codeUrl: 'https://github.com/abhijitbiswal1902/Instant_Arogya', // Example GitHub URL // Changed
    dataAiHint: 'healthcare ecommerce medicine',
  },
  {
    id: '3',
    title: 'FleetSync System',
    shortDescription: 'Fleet management for resource optimization, cost reduction, and real-time vehicle tracking.',
    imageUrl: 'https://placehold.co/600x375.png',
    codeUrl: 'https://github.com/abhijitbiswal1902/fleetsync', // Example GitHub URL // Changed
    dataAiHint: 'fleet management logistics',
  },
  {
    id: '4',
    title: 'AI-Powered Chatbot',
    shortDescription: 'Developed an AI chatbot using LLMs (Ollama) and FastAPI for enhanced user interaction and support.',
    imageUrl: 'https://placehold.co/600x375.png',
    codeUrl: 'https://github.com/abhijitbiswal1902/OllamaChatbot2', // Example GitHub URL // Changed
    dataAiHint: 'ai chatbot llm',
  },
  { 
    id: '5',
    title: 'Community of Gamerz', // Changed from "Instant Arogya (Support)"
    shortDescription: 'Blockchain-powered platform for transparent gamer skill showcasing and E-Sports recruitment.', // Changed
    imageUrl: 'https://placehold.co/600x375.png', 
    codeUrl: 'https://github.com/yourusername/community-of-gamerz-redux', // Example GitHub URL
    dataAiHint: 'blockchain gaming esports', // Changed
    codeUrl: 'https://github.com/abhijitbiswal1902/COG', // Changed
  },
  // Add more projects here if needed, but only first 5 will be used by current layout.
  // { 
  //   id: '6', 
  //   title: 'Instant Arogya (Logistics)', 
  //   shortDescription: 'Optimizing delivery routes and ambulance dispatch for rapid response times.', 
  //   imageUrl: 'https://placehold.co/600x375.png', 
  //   dataAiHint: 'ambulance logistics optimization', 
  // },
];

// We need exactly 5 projects for this layout.
const featureProjectsData = allProjectsData.slice(0, 5);

// Define classes for each grid item's positioning
const projectItemClasses = [
  'md:col-start-1 md:row-start-1 md:row-span-2', // Project 1 (Tall)
  'md:col-start-2 md:row-start-1',             // Project 2 (Top-Mid)
  'md:col-start-3 md:row-start-1',             // Project 3 (Top-Right)
  'md:col-start-2 md:row-start-2',             // Project 4 (Bottom-Mid)
  'md:col-start-3 md:row-start-2',             // Project 5 (Bottom-Right)
];

// Define aspect ratios for images in each panel
const imageAspectRatios = [
  'aspect-[2/3]', // Project 1
  'aspect-[4/3]', // Project 2
  'aspect-[4/3]', // Project 3
  'aspect-[4/3]', // Project 4
  'aspect-[4/3]', // Project 5
];

// Define placeholder URLs for each panel based on aspect ratio
const placeholderUrls = [
  'https://placehold.co/400x600.png', // Project 1
  'https://placehold.co/400x300.png', // Project 2
  'https://placehold.co/400x300.png', // Project 3
  'https://placehold.co/400x300.png', // Project 4
  'https://placehold.co/400x300.png', // Project 5
];


export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16 rounded-xl border border-primary/20 shadow-[0px_0px_15px_2px_hsl(var(--accent)/0.7),_0px_0px_30px_5px_hsl(var(--primary)/0.4),_5px_5px_20px_-5px_hsl(var(--accent)/0.2)]">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Featured Projects & Capabilities
          </h2>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground sm:text-xl">
            Showcasing my ability to conceptualize, design, and develop impactful solutions across various domains.
          </p>
        </div>
        
        {featureProjectsData.length === 5 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 md:gap-8">
            {featureProjectsData.map((project, index) => (
              <div
                key={project.id}
                className={`bg-background rounded-lg overflow-hidden shadow-lg border border-border/50 flex flex-col transition-all duration-300 hover:shadow-primary/30 hover:border-primary/40 ${projectItemClasses[index]}`}
              >
                <div className={`relative w-full overflow-hidden ${imageAspectRatios[index]}`}>
                  <Image
                    src={placeholderUrls[index]}
                    alt={project.title}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={project.dataAiHint}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  {project.codeUrl && (
                    <div className="flex justify-end mb-2">
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github className="h-6 w-6" />
                      </a>
                    </div>
                  )}
                  <h3 className="text-2xl font-semibold text-accent mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">
            This layout requires exactly 5 projects. Please adjust the project data.
          </p>
        )}
      </div>
    </section>
  );
}
