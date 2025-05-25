import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-card text-card-foreground">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-10 md:flex-row md:px-6">
        <p className="text-sm text-muted-foreground text-center md:text-left">
          &copy; {currentYear} Abhijit Biswal. All rights reserved. <br className="sm:hidden"/>Designed & Built by Abhijit Biswal.
        </p>
        <div className="flex gap-6">
          <Link href="https://github.com/abhijitbiswal1902" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="text-muted-foreground hover:text-primary transition-colors">
            <Github className="h-6 w-6" />
          </Link>
          <Link href="https://www.linkedin.com/in/abhijit-biswal-b8559025b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin className="h-6 w-6" />
          </Link>
          <Link href="mailto:abhijitbiswal1902@gmail.com" aria-label="Email Me" className="text-muted-foreground hover:text-primary transition-colors">
            <Mail className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
