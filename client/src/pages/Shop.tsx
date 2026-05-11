import { Link } from 'wouter';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Shop() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Content */}
      <section className="pt-24 pb-20 min-h-screen flex items-center">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6">
            <ShoppingBag size={64} className="mx-auto text-accent mb-4" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Shop Coming Soon
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We are currently setting up our direct shopping experience. In the meantime, you can browse our curated products and shop directly from Amazon and Jumia using our affiliate links.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/trending" className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded hover:scale-105 transition-transform duration-200 flex items-center justify-center gap-2">
              Browse Products
              <ShoppingBag size={18} />
            </Link>
            <Link href="/" className="px-6 py-3 border-2 border-accent text-accent font-bold rounded hover:bg-accent hover:text-accent-foreground transition-all duration-200 flex items-center justify-center gap-2">
              <ArrowLeft size={18} />
              Back Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
