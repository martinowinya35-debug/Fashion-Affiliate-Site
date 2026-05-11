import { Link } from 'wouter';
import { Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold neon-glow mb-4">DRIP</div>
            <p className="text-sm text-muted-foreground">
              Your ultimate destination for Gen Z fashion trends and affiliate shopping.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-sm">Navigation</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/trending" className="hover:text-accent transition-colors">Trending</Link></li>
              <li><Link href="/categories" className="hover:text-accent transition-colors">Categories</Link></li>
              <li><Link href="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-sm">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-accent transition-colors">Men&apos;s Fashion</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Women&apos;s Fashion</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Shoes</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Accessories</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-sm">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          {/* Affiliate Disclaimer */}
          <div className="bg-muted/50 border border-border rounded-lg p-4 mb-6">
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-accent">Affiliate Disclosure:</span> Some links on this website may be affiliate links. If you click on a link and make a purchase, we may earn a small commission at no additional cost to you. This helps support our website and allows us to continue providing you with great content.
            </p>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
            <p>&copy; 2024 DRIP Fashion. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-accent transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
