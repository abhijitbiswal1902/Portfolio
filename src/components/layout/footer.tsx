import { Mountain } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-primary">
          <Mountain className="h-5 w-5" />
          <span className="font-bold">FolioForge</span>
        </Link>
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} FolioForge. All rights reserved.
        </p>
        <div className="flex gap-4">
          {/* Placeholder for social links if needed in future */}
          {/* <Link href="#" className="text-sm text-muted-foreground hover:text-accent">Privacy</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-accent">Terms</Link> */}
        </div>
      </div>
    </footer>
  );
}
