import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Content */}
      <section className="pt-24 pb-20 min-h-screen flex items-center">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6">
            <div className="text-8xl font-bold text-accent neon-glow mb-4">404</div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Page Not Found
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Oops! It looks like you&apos;ve wandered off the fashion runway. The page you&apos;re looking for doesn&apos;t exist.
          </p>

          <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-bold rounded hover:scale-105 transition-transform duration-200">
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
