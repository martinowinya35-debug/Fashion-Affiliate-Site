import { Link } from 'wouter';
import { ArrowRight, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import OutfitCard from '@/components/OutfitCard';
import { products, outfits, categories } from '@/lib/mockData';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const trendingOutfits = outfits.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pb-20 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 fade-in-up">
              <div>
                <div className="inline-block mb-4">
                  <span className="text-xs font-mono text-accent uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full">
                    ✨ New Trends Daily
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  Find Your Next <span className="neon-glow">Fashion</span> Look
                </h1>
              </div>

              <p className="text-lg text-muted-foreground max-w-md">
                Discover trendy outfits, shop from Amazon and Jumia, and stay ahead of the fashion curve with our curated Gen Z style guide.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/trending" className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded hover:scale-105 transition-transform duration-200 flex items-center justify-center gap-2">
                  Explore Trends
                  <ArrowRight size={18} />
                </Link>
                <Link href="/categories" className="px-6 py-3 border-2 border-accent text-accent font-bold rounded hover:bg-accent hover:text-accent-foreground transition-all duration-200 flex items-center justify-center gap-2">
                  Shop Now
                  <Zap size={18} />
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-2xl font-bold text-accent">500+</div>
                  <p className="text-xs text-muted-foreground">Products</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">50+</div>
                  <p className="text-xs text-muted-foreground">Outfits</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">2</div>
                  <p className="text-xs text-muted-foreground">Retailers</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-96 md:h-full min-h-96 rounded-lg overflow-hidden border-2 border-accent neon-border">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/hero-streetwear-SeDUFKrxgA2jWwQd6bUt2M.webp"
                alt="Hero Fashion"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-12 md:py-16 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link key={cat.id} href="/categories" className="group">
                <div className="bg-background border border-border rounded-lg p-6 text-center hover:border-accent hover:bg-muted transition-all duration-300 cursor-pointer">
                  <div className="text-4xl mb-3">{cat.icon}</div>
                  <p className="font-bold text-foreground group-hover:text-accent transition-colors">
                    {cat.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Featured Products
            </h2>
            <Link href="/trending" className="text-accent font-bold hover:gap-2 flex items-center gap-1 transition-all">
              View All
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Outfits */}
      <section className="py-12 md:py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Trending Outfits
            </h2>
            <Link href="/trending" className="text-accent font-bold hover:gap-2 flex items-center gap-1 transition-all">
              View All
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendingOutfits.map((outfit) => (
              <OutfitCard key={outfit.id} outfit={outfit} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-accent/20 via-destructive/20 to-accent/20 border-2 border-accent rounded-lg p-8 md:p-12 text-center neon-border">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Ready to Level Up Your Style?
            </h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Browse our complete collection of trendy outfits and fashion items. Shop from Amazon and Jumia with our affiliate links.
            </p>
            <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground font-bold rounded hover:scale-105 transition-transform duration-200">
              Start Shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
