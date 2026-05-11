import { useState } from 'react';
import { Filter } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import OutfitCard from '@/components/OutfitCard';
import { products, outfits } from '@/lib/mockData';

export default function Trending() {
  const [activeTab, setActiveTab] = useState<'products' | 'outfits'>('products');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-12 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Trending Now
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover the hottest fashion items and outfits trending right now.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="sticky top-20 bg-card border-b border-border z-40">
        <div className="container mx-auto px-4">
          <div className="flex gap-4 md:gap-8">
            <button
              onClick={() => setActiveTab('products')}
              className={`py-4 font-bold border-b-2 transition-colors ${
                activeTab === 'products'
                  ? 'border-accent text-accent'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab('outfits')}
              className={`py-4 font-bold border-b-2 transition-colors ${
                activeTab === 'outfits'
                  ? 'border-accent text-accent'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Outfits
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          {activeTab === 'products' && (
            <div>
              {/* Filter */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Filter size={20} className="text-accent" />
                  <span className="font-bold text-foreground">Filter by Category</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded font-semibold transition-all duration-200 ${
                        selectedCategory === cat
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted text-foreground hover:border-accent border border-border'
                      }`}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No products found in this category.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'outfits' && (
            <div>
              {/* Outfits Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {outfits.map((outfit) => (
                  <OutfitCard key={outfit.id} outfit={outfit} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
