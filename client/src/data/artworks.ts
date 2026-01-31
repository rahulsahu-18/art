// Static dummy data for artworks
export interface Artwork {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  featured: boolean;
}

export const artworks: Artwork[] = [
  {
    id: "1",
    title: "Miniature Garden House",
    category: "Miniatures",
    description: "A delicate handcrafted miniature garden house made with polymer clay and natural materials. Each tiny detail is carefully sculpted to create a magical fairy-tale atmosphere.",
    image: "https://i.ibb.co/Z6wYLdYx/image.png",
    featured: true,
  },
  {
    id: "2",
    title: "Obviously mu hauchi gote jhia ta mora bhao khaibata swabhabik😎",
    category: "Wall Art",
    description: "Beautiful pressed wildflowers arranged in a vintage wooden frame. Each piece captures the ephemeral beauty of nature preserved forever.",
    image: "https://i.ibb.co/1tKyVJjM/image.png",
    featured: true,
  },
  {
    id: "3",
    title: "Handwoven Wall Hanging",
    category: "Textiles",
    description: "A bohemian-inspired macramé wall hanging made with natural cotton rope and wooden beads. Adds warmth and texture to any space.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&h=600&fit=crop",
    featured: true,
  },
  {
    id: "4",
    title: "Ceramic Tea Set",
    category: "Ceramics",
    description: "Hand-thrown ceramic tea set with a soft sage glaze. Each piece is unique with subtle variations that make it one-of-a-kind.",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=600&fit=crop",
    featured: false,
  },
  {
    id: "5",
    title: "Embroidered Cushion",
    category: "Textiles",
    description: "Hand-embroidered cushion cover featuring delicate floral motifs. Crafted with love using traditional embroidery techniques.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop",
    featured: true,
  },
  {
    id: "6",
    title: "Tiny Book Necklace",
    category: "Jewelry",
    description: "A miniature leather-bound book pendant that opens to reveal tiny pages. Perfect for book lovers and dreamers.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop",
    featured: false,
  },
  {
    id: "7",
    title: "Watercolor Originals",
    category: "Paintings",
    description: "Original watercolor paintings depicting serene landscapes and botanical subjects. Each piece tells a story of nature's quiet beauty.",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop",
    featured: true,
  },
  {
    id: "8",
    title: "Scented Soy Candles",
    category: "Miniatures",
    description: "Hand-poured soy candles with natural essential oils. Each candle burns cleanly and fills your space with calming aromas.",
    image: "https://i.ibb.co/vCCzZt0S/image.png",
    featured: false,
  },
  {
    id: "9",
    title: "Scented Soy Candles",
    category: "Miniatures",
    description: "Hand-poured soy candles with natural essential oils. Each candle burns cleanly and fills your space with calming aromas.",
    image: "https://i.ibb.co/mrddw0nk/image.png",
    featured: false,
  },
];

export const categories = [
  "All",
  "Miniatures",
  "Wall Art",
  "Textiles",
  "Ceramics",
  "Jewelry",
  "Paintings",
  "Home Decor",
];
