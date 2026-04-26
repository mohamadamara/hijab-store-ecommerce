import { Product, HijabCategory, ProductColor } from './types.ts';
import { ShoppingBag, Star, Shield, Truck, Heart } from 'lucide-react';

export const CATEGORIES: { name: string; slug: HijabCategory; description: string; image: string }[] = [
  { 
    name: 'Chiffon', 
    slug: 'Chiffon', 
    description: 'Lightweight, breathable, and perfect for elegant drapes.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Satin', 
    slug: 'Satin', 
    description: 'Luxurious sheen for formal occasions and evening wear.',
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Cotton', 
    slug: 'Cotton', 
    description: 'Everyday comfort with high absorption and soft touch.',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Silk', 
    slug: 'Silk', 
    description: 'The ultimate luxury. Pure silk for a sophisticated look.',
    image: 'https://images.unsplash.com/photo-1584305104345-a4502283083b?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Jersey', 
    slug: 'Jersey', 
    description: 'Stretchable, pin-less comfort for an active lifestyle.',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Instant', 
    slug: 'Instant', 
    description: 'Ready-to-wear elegance for the woman on the go.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800'
  },
];

export const COLORS: ProductColor[] = [
  { name: 'Rose Gold', hex: '#E5B39B' },
  { name: 'Champagne', hex: '#F7E7CE' },
  { name: 'Burgundy', hex: '#800020' },
  { name: 'Dusty Pink', hex: '#DCAE96' },
  { name: 'Sage Green', hex: '#9C9F84' },
  { name: 'Navy Blue', hex: '#000080' },
  { name: 'Midnight Black', hex: '#1A1A1A' },
  { name: 'Cream', hex: '#FFFDD0' },
  { name: 'Pearl White', hex: '#FBFCF8' },
  { name: 'Latte', hex: '#C5A08E' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Chiffon Hijab – Rose Gold',
    description: 'Our signature premium chiffon hijab offers a delicate, lightweight feel with a sophisticated drape. Perfect for both everyday elegance and special occasions.',
    price: 35,
    category: 'Chiffon',
    material: 'Premium Bubble Chiffon',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1200'
    ],
    colors: [COLORS[0], COLORS[1], COLORS[3], COLORS[7]],
    features: ['Non-slip texture', 'High-quality finish', 'Sheer but opaque when folded', 'Breathable fabric'],
    careInstructions: ['Hand wash cold', 'Do not bleach', 'Iron on low heat', 'Dry flat'],
    dimensions: '180cm x 75cm',
    inStock: true,
    isBestseller: true,
    isNew: true
  },
  {
    id: '2',
    name: 'Silk Medley Wrap – Deep Burgundy',
    description: 'Experience pure opulence with our 100% pure silk hijab. The Deep Burgundy shade adds a regal touch to any ensemble.',
    price: 85,
    category: 'Silk',
    material: '100% Pure Mulberry Silk',
    images: [
      'https://images.unsplash.com/photo-1584305104345-a4502283083b?auto=format&fit=crop&q=80&w=1200'
    ],
    colors: [COLORS[2], COLORS[6], COLORS[5]],
    features: ['Hypoallergenic', 'Temperature regulating', 'Natural sheen', 'Double-hemmed edges'],
    careInstructions: ['Dry clean only', 'Use silk detergent', 'Do not wring'],
    dimensions: '175cm x 70cm',
    inStock: true,
    isBestseller: true
  },
  {
    id: '3',
    name: 'Everyday Active Jersey – Sage Green',
    description: 'The ultimate choice for the active woman. Our stretch jersey stays in place without pins all day long.',
    price: 28,
    category: 'Jersey',
    material: 'Premium Cotton Jersey Blend',
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1200'
    ],
    colors: [COLORS[4], COLORS[6], COLORS[9], COLORS[5]],
    features: ['Four-way stretch', 'Pin-less style', 'Moisture-wicking', 'Tangle-free'],
    careInstructions: ['Machine wash warm', 'Tumble dry low', 'Iron if needed'],
    dimensions: '180cm x 80cm',
    inStock: true,
    isNew: true
  },
  {
    id: '4',
    name: 'Classic Crinkle Cotton – Latte',
    description: 'Effortless style meets maximum comfort. The crinkle texture means no ironing is needed, making it your best travel companion.',
    price: 22,
    category: 'Cotton',
    material: '100% Organic Crinkle Cotton',
    images: [
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1200'
    ],
    colors: [COLORS[9], COLORS[7], COLORS[8], COLORS[1]],
    features: ['No ironing required', 'Very lightweight', 'Raw edge design', 'Cooling effect'],
    careInstructions: ['Machine wash cold', 'Air dry only', 'Do not iron'],
    dimensions: '190cm x 90cm',
    inStock: true
  },
  {
    id: '5',
    name: 'Instant Luxe Slip-on – Midnight Black',
    description: 'Ready in seconds. Our instant luxe collection features a pre-stitched chin for a perfect fit every time.',
    price: 40,
    category: 'Instant',
    material: 'Textured Georgette with Cotton Inner',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1200'
    ],
    colors: [COLORS[6], COLORS[5], COLORS[2]],
    features: ['Integrated inner cap', 'Pre-stitched', 'Full coverage', 'Elegant drape'],
    careInstructions: ['Gentle cycle wash', 'Do not bleach', 'Steam iron only'],
    dimensions: 'Standard fit',
    inStock: true,
    isBestseller: true
  },
  {
    id: '6',
    name: 'Evening Glow Satin – Champagne',
    description: 'Shine at every event. Our satin hijabs feature a high-gloss finish that catches the light beautifully.',
    price: 45,
    category: 'Satin',
    material: 'High-Density Royal Satin',
    images: [
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=1200'
    ],
    colors: [COLORS[1], COLORS[0], COLORS[8], COLORS[2]],
    features: ['Mirror-like sheen', 'Luxurious weight', 'Easy to style', 'Opaque fabric'],
    careInstructions: ['Hand wash only', 'Use fabric softener', 'Low steam iron'],
    dimensions: '180cm x 70cm',
    inStock: false
  }
];

export const REVIEWS = [
  {
    id: '1',
    userName: 'Amana K.',
    rating: 5,
    comment: 'The quality of the chiffon is unlike anything I have bought before. So lightweight and the color is exactly as shown.',
    date: 'Oct 12, 2023'
  },
  {
    id: '2',
    userName: 'Fatima Z.',
    rating: 5,
    comment: 'I love the Instant collection! Makes my busy mornings so much easier without compromising on style.',
    date: 'Nov 05, 2023'
  },
  {
    id: '3',
    userName: 'Zahra M.',
    rating: 4,
    comment: 'The Silk hijab is stunning. It is a bit slippery but with a good under-cap, it looks amazing for weddings.',
    date: 'Dec 01, 2023'
  }
];
