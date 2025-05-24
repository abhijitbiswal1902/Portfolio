
import ProjectCard, { type Project } from './project-card';

const projectsData: Project[] = [
  {
    id: '1',
    title: 'Community of Gamerz',
    description: 'Developed a blockchain-powered platform for gamers to transparently showcase skills and achievements, aiding E-Sports recruitment. Engineered Ethereum-based smart contracts in Solidity to ensure security, authenticity, and decentralization of player credentials. Built an interactive UI with React.js and Tailwind CSS, leveraging Hardhat and Ether.js for streamlined blockchain development and testing.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'blockchain gaming esports',
    tags: ['Solidity', 'React.js', 'Tailwind CSS', 'Hardhat', 'Ether.js', 'Blockchain'],
  },
  {
    id: '2',
    title: 'Instant Arogya',
    description: 'Built a progressive quick-commerce platform for fast and reliable medicine delivery with real-time inventory tracking, scheduling of lab tests, and remote ambulance requesting service. Integrated Geo-location API for pharmacy tracking and Razorpay payment gateway for secure digital transactions. Implemented an emergency ambulance service feature, enabling instant medical assistance requests.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'healthcare ecommerce medicine',
    tags: ['React.js', 'Node.js', 'Tailwind CSS', 'MongoDB', 'Geo-location API', 'Razorpay'],
  },
  {
    id: '3',
    title: 'FleetSync (Development Underway)',
    description: 'Designed a fleet management system to optimize resource utilization, reduce costs, and enable real-time vehicle tracking. Developed an interactive dashboard using GoMaps API for precise navigation and route planning. Automated deployment with CI/CD pipelines via Jenkins and GitHub Actions, improving system reliability. Leveraged AWS, Docker, and SQL for enhanced scalability, security, and efficiency in fleet operations.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'fleet management logistics',
    tags: ['React.js', 'Node.js', 'Tailwind CSS', 'MongoDB', 'AWS', 'Docker', 'SQL', 'GitHub Actions', 'CI/CD'],
  },
  {
    id: '4', // New unique ID
    title: 'Instant Arogya',
    description: 'Built a progressive quick-commerce platform for fast and reliable medicine delivery with real-time inventory tracking, scheduling of lab tests, and remote ambulance requesting service. Integrated Geo-location API for pharmacy tracking and Razorpay payment gateway for secure digital transactions. Implemented an emergency ambulance service feature, enabling instant medical assistance requests.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'healthcare ecommerce medicine',
    tags: ['React.js', 'Node.js', 'Tailwind CSS', 'MongoDB', 'Geo-location API', 'Razorpay'],
  },
  {
    id: '5', // New unique ID
    title: 'Instant Arogya',
    description: 'Built a progressive quick-commerce platform for fast and reliable medicine delivery with real-time inventory tracking, scheduling of lab tests, and remote ambulance requesting service. Integrated Geo-location API for pharmacy tracking and Razorpay payment gateway for secure digital transactions. Implemented an emergency ambulance service feature, enabling instant medical assistance requests.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'healthcare ecommerce medicine',
    tags: ['React.js', 'Node.js', 'Tailwind CSS', 'MongoDB', 'Geo-location API', 'Razorpay'],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16 border border-primary/20 shadow-[0px_-3px_20px_0px_hsl(var(--accent)/0.7),_0px_0px_30px_0px_hsl(var(--primary)/0.4),_5px_5px_20px_-5px_hsl(35_100%_55%/0.6)] rounded-xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A selection of projects I've developed, showcasing my skills in various technologies.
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
