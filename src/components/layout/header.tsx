
"use client";
import Link from 'next/link';
import { User, Code, Briefcase, Award, MessageSquare, Menu, GitMerge } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: '#about', label: 'About Me', icon: <User className="h-5 w-5" /> },
  { href: '#tech-stack', label: 'Tech Stack', icon: <Code className="h-5 w-5" /> },
  { href: '#projects', label: 'Projects', icon: <Briefcase className="h-5 w-5" /> },
  { href: '#experience', label: 'Experience', icon: <GitMerge className="h-5 w-5" /> },
  { href: '#achievements', label: 'Achievements', icon: <Award className="h-5 w-5" /> },
  { href: '#contact', label: 'Contact', icon: <MessageSquare className="h-5 w-5" /> },
];

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);


  const closeSheet = () => setIsSheetOpen(false);

  if (!isMounted) {
    // Optional: return a placeholder or null to avoid SSR mismatch for Sheet
    return (
      <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="text-xl font-bold text-primary transition-colors hover:text-accent">
            Abhijit Biswal
          </Link>
          <div className="md:hidden">
            <Button variant="outline" size="icon" aria-label="Toggle navigation menu">
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-xl font-bold text-primary transition-colors hover:text-accent">
          Abhijit Biswal
        </Link>
        
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-base font-medium text-foreground/90 transition-colors hover:text-primary rounded-lg border border-transparent hover:border-primary bg-neon-blue"
            >
              {link.label}{' '}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Toggle navigation menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-card border-border">
              <div className="p-4">
                <Link href="/" className="mb-6 block text-xl font-bold text-primary" onClick={closeSheet}>
                   Abhijit Biswal
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-3 rounded-md p-3 text-foreground/90 transition-colors hover:bg-primary/10 hover:text-primary"
                      onClick={closeSheet}
                    >
                      {link.icon}
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
