import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold neon-glow">DRIP</div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-accent transition-colors">
            Home
          </Link>
          <Link href="/trending" className="text-foreground hover:text-accent transition-colors">
            Trending
          </Link>
          <Link href="/categories" className="text-foreground hover:text-accent transition-colors">
            Categories
          </Link>
          <Link href="/blog" className="text-foreground hover:text-accent transition-colors">
            Blog
          </Link>
          <Link href="/shop" className="px-4 py-2 bg-accent text-accent-foreground rounded hover:scale-105 transition-transform">
            Shop Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/" className="text-foreground hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/trending" className="text-foreground hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
              Trending
            </Link>
            <Link href="/categories" className="text-foreground hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
              Categories
            </Link>
            <Link href="/blog" className="text-foreground hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
              Blog
            </Link>
            <Link href="/shop" className="px-4 py-2 bg-accent text-accent-foreground rounded hover:scale-105 transition-transform text-center" onClick={() => setIsOpen(false)}>
              Shop Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
