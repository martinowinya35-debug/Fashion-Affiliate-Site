import { ArrowRight } from 'lucide-react';
import { BlogPost } from '@/lib/mockData';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="group bg-card rounded-lg overflow-hidden hover-scale border border-border hover:border-accent transition-all duration-300">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-muted h-48 md:h-56">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4 md:p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono text-accent uppercase tracking-wider">
            {post.category}
          </span>
          <span className="text-xs text-muted-foreground">
            {formattedDate}
          </span>
        </div>

        <h3 className="text-lg font-bold mb-2 text-foreground line-clamp-2">
          {post.title}
        </h3>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {post.excerpt}
        </p>

        {/* Read More Link */}
        <button className="flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all duration-200 group/link">
          Read More
          <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
