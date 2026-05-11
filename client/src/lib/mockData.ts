export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  amazonLink: string;
  jumiaLink: string;
}

export interface Outfit {
  id: string;
  name: string;
  description: string;
  image: string;
  items: string[];
  amazonLink: string;
  jumiaLink: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Oversized Black Hoodie',
    category: 'Tops',
    price: 49.99,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-1-RsECGaY3A9gVatZ8cGJDq.webp',
    description: 'Premium oversized hoodie with bold graphic print. Perfect for streetwear looks.',
    amazonLink: 'https://amazon.com/s?k=oversized+hoodie',
    jumiaLink: 'https://www.jumia.com.ng/search?q=oversized+hoodie',
  },
  {
    id: '2',
    name: 'Wide Leg Cargo Pants',
    category: 'Bottoms',
    price: 59.99,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-1-RsECGaY3A9gVatZ8cGJDq.webp',
    description: 'Comfortable wide-leg cargo pants with multiple pockets. Gen Z essential.',
    amazonLink: 'https://amazon.com/s?k=cargo+pants',
    jumiaLink: 'https://www.jumia.com.ng/search?q=cargo+pants',
  },
  {
    id: '3',
    name: 'Chunky Platform Sneakers',
    category: 'Shoes',
    price: 79.99,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-2-ALF9eLAEvKpuyfxYmszWU5.webp',
    description: 'Bold chunky sneakers with platform sole. Statement piece for any outfit.',
    amazonLink: 'https://amazon.com/s?k=platform+sneakers',
    jumiaLink: 'https://www.jumia.com.ng/search?q=platform+sneakers',
  },
  {
    id: '4',
    name: 'Vintage Band T-Shirt',
    category: 'Tops',
    price: 29.99,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-1-RsECGaY3A9gVatZ8cGJDq.webp',
    description: 'Retro vintage band graphic tee. Perfect for layering or standalone.',
    amazonLink: 'https://amazon.com/s?k=vintage+band+tshirt',
    jumiaLink: 'https://www.jumia.com.ng/search?q=vintage+band+tshirt',
  },
  {
    id: '5',
    name: 'Black Blazer with Neon Trim',
    category: 'Outerwear',
    price: 89.99,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-2-ALF9eLAEvKpuyfxYmszWU5.webp',
    description: 'Sleek black blazer with electric blue neon trim. Perfect for elevated casual.',
    amazonLink: 'https://amazon.com/s?k=black+blazer',
    jumiaLink: 'https://www.jumia.com.ng/search?q=black+blazer',
  },
  {
    id: '6',
    name: 'Silver Chain Necklace',
    category: 'Accessories',
    price: 19.99,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-1-RsECGaY3A9gVatZ8cGJDq.webp',
    description: 'Chunky silver chain necklace. Essential accessory for streetwear.',
    amazonLink: 'https://amazon.com/s?k=silver+chain+necklace',
    jumiaLink: 'https://www.jumia.com.ng/search?q=silver+chain+necklace',
  },
  {
    id: '7',
    name: 'Black Crossbody Bag',
    category: 'Accessories',
    price: 69.99,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-1-RsECGaY3A9gVatZ8cGJDq.webp',
    description: 'Sleek black crossbody bag with multiple compartments. Perfect for everyday.',
    amazonLink: 'https://amazon.com/s?k=crossbody+bag',
    jumiaLink: 'https://www.jumia.com.ng/search?q=crossbody+bag',
  },
  {
    id: '8',
    name: 'White Oversized Tee',
    category: 'Tops',
    price: 24.99,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-3-FYtLLRCVMtNNXUQUghEVKE.webp',
    description: 'Classic white oversized t-shirt. Versatile wardrobe staple.',
    amazonLink: 'https://amazon.com/s?k=oversized+tee',
    jumiaLink: 'https://www.jumia.com.ng/search?q=oversized+tee',
  },
];

export const outfits: Outfit[] = [
  {
    id: '1',
    name: 'Urban Streetwear Look',
    description: 'Bold black and neon aesthetic. Perfect for a night out.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/hero-streetwear-SeDUFKrxgA2jWwQd6bUt2M.webp',
    items: ['Oversized Black Hoodie', 'Wide Leg Cargo Pants', 'Chunky Platform Sneakers'],
    amazonLink: 'https://amazon.com/s?k=streetwear+outfit',
    jumiaLink: 'https://www.jumia.com.ng/search?q=streetwear+outfit',
  },
  {
    id: '2',
    name: 'Casual Cool Vibes',
    description: 'Relaxed fit with statement pieces. Great for casual hangouts.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-2-ALF9eLAEvKpuyfxYmszWU5.webp',
    items: ['White Oversized Tee', 'Wide Leg Cargo Pants', 'Black Crossbody Bag'],
    amazonLink: 'https://amazon.com/s?k=casual+outfit',
    jumiaLink: 'https://www.jumia.com.ng/search?q=casual+outfit',
  },
  {
    id: '3',
    name: 'Elevated Casual',
    description: 'Dress up your basics with a blazer. Perfect for dates or events.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-3-FYtLLRCVMtNNXUQUghEVKE.webp',
    items: ['Black Blazer with Neon Trim', 'Vintage Band T-Shirt', 'Chunky Platform Sneakers'],
    amazonLink: 'https://amazon.com/s?k=blazer+outfit',
    jumiaLink: 'https://www.jumia.com.ng/search?q=blazer+outfit',
  },
  {
    id: '4',
    name: 'Minimalist Chic',
    description: 'Less is more. Simple black and white palette with bold accessories.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/trending-outfit-1-RsECGaY3A9gVatZ8cGJDq.webp',
    items: ['White Oversized Tee', 'Black Wide Leg Pants', 'Silver Chain Necklace'],
    amazonLink: 'https://amazon.com/s?k=minimalist+outfit',
    jumiaLink: 'https://www.jumia.com.ng/search?q=minimalist+outfit',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'How to Dress Stylish on a Budget',
    excerpt: 'Learn how to build a killer wardrobe without breaking the bank.',
    content: 'Fashion doesn\'t have to be expensive. With smart shopping and timeless pieces, you can create amazing looks on any budget. Start with basics like white tees, black pants, and neutral jackets. Mix and match with statement pieces and accessories to create unique outfits.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/blog-hero-CJvL76nwueNssUt9bQe7Kt.webp',
    date: '2024-05-01',
    category: 'Tips & Tricks',
  },
  {
    id: '2',
    title: 'Top Streetwear Trends This Season',
    excerpt: 'Discover the hottest streetwear trends taking over the fashion world.',
    content: 'Oversized silhouettes, bold graphics, and neon accents are dominating the streetwear scene. Cargo pants are back, vintage band tees are essential, and chunky sneakers are a must-have. Layer your pieces and don\'t be afraid to mix textures and colors.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/blog-hero-CJvL76nwueNssUt9bQe7Kt.webp',
    date: '2024-04-28',
    category: 'Trends',
  },
  {
    id: '3',
    title: 'Outfit Ideas for Every Occasion',
    excerpt: 'From casual to formal, we\'ve got outfit ideas for every situation.',
    content: 'Whether you\'re heading to school, a party, or a casual hangout, having go-to outfit formulas makes getting dressed easier. Start with a base piece, add a statement item, and finish with accessories. Mix and match these elements to create endless combinations.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/blog-hero-CJvL76nwueNssUt9bQe7Kt.webp',
    date: '2024-04-25',
    category: 'Style Guide',
  },
  {
    id: '4',
    title: 'The Ultimate Accessory Guide',
    excerpt: 'Master the art of accessorizing to elevate any outfit.',
    content: 'Accessories are the key to transforming a basic outfit into something special. Invest in quality pieces like silver chains, crossbody bags, and statement rings. Don\'t overdo it - choose 2-3 key accessories per outfit for maximum impact.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663596387152/Xu2593tF8vwMvYhDaMovZX/blog-hero-CJvL76nwueNssUt9bQe7Kt.webp',
    date: '2024-04-22',
    category: 'Tips & Tricks',
  },
];

export const categories = [
  { id: 'mens', name: "Men's Fashion", icon: '👕' },
  { id: 'womens', name: "Women's Fashion", icon: '👗' },
  { id: 'shoes', name: 'Shoes', icon: '👟' },
  { id: 'accessories', name: 'Accessories', icon: '⌚' },
];
