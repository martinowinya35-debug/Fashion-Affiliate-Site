import { ShoppingBag } from 'lucide-react';
import { Outfit } from '@/lib/mockData';

interface OutfitCardProps {
  outfit: Outfit;
}

export default function OutfitCard({ outfit }: OutfitCardProps) {
  return (
    <div className="group bg-card rounded-lg overflow-hidden hover-scale border border-border hover:border-accent transition-all duration-300">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-muted h-64 md:h-72">
        <img
          src={outfit.image}
          alt={outfit.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
        
        {/* Overlay Badge */}
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold uppercase">
          Outfit
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-6">
        <h3 className="text-xl font-bold mb-2 text-foreground">
          {outfit.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {outfit.description}
        </p>

        {/* Items List */}
        <div className="mb-4 pb-4 border-b border-border">
          <p className="text-xs text-accent font-semibold mb-2 uppercase">Items:</p>
          <ul className="text-xs text-foreground space-y-1">
            {outfit.items.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-accent">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-2">
          <a
            href={outfit.amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-accent text-accent-foreground rounded font-semibold hover:scale-105 transition-transform duration-200 text-sm"
          >
            <ShoppingBag size={16} />
            Shop
          </a>
          <a
            href={outfit.jumiaLink}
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
