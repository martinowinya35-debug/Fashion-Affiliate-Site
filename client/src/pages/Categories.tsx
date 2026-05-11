import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/lib/mockData';

export default function Categories() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tops');

  const filteredProducts = products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-12 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Shop by Category
          </h1>
          <p className="text-lg text-muted-foreground">
            Browse our curated collection of fashion items organized by category.
          </p>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`group p-6 rounded-lg border-2 transition-all duration-300 text-center ${
                  selectedCategory === cat.name
                    ? 'border-accent bg-accent/10'
                    : 'border-border bg-background hover:border-accent'
                }`}
              >
                <div className="text-4xl mb-3 group-hover:scale-125 transition-transform">
                  {cat.icon}
                </div>
                <p className={`font-bold ${
                  selectedCategory === cat.name ? 'text-accent' : 'text-foreground'
                }`}>
                  {cat.name}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              {selectedCategory}
            </h2>
            <p className="text-muted-foreground">
              {filteredProducts.length} products available
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No products found in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
