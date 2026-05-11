import { ShoppingBag } from 'lucide-react';
import { Product } from '@/lib/mockData';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-card rounded-lg overflow-hidden hover-scale border border-border hover:border-accent transition-all duration-300">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-muted h-64 md:h-72">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-4 md:p-6">
        <div className="text-xs font-mono text-accent mb-2 uppercase tracking-wider">
          {product.category}
        </div>
        <h3 className="text-lg font-bold mb-2 text-foreground line-clamp-2">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Price */}
        <div className="mb-4">
          <span className="text-2xl font-bold text-accent">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-2">
          <a
            href={product.amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-accent text-accent-foreground rounded font-semibold hover:scale-105 transition-transform duration-200 text-sm"
          >
            <ShoppingBag size={16} />
            Amazon
          </a>
          <a
            href={product.jumiaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border-2 border-accent text-accent rounded font-semibold hover:bg-accent hover:text-accent-foreground transition-all duration-200 text-sm"
          >
            <ShoppingBag size={16} />
            Jumia
          </a>
        </div>
      </div>
    </div>
  );
}
