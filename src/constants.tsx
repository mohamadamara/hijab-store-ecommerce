import { Product, HijabCategory, ProductColor } from './types.ts';
import { ShoppingBag, Star, Shield, Truck, Heart } from 'lucide-react';
import { withImageVersion } from './utils/imageUrl.ts';

export const CATEGORIES: { name: string; slug: HijabCategory; description: string; image: string }[] = [
  { 
    name: 'Hijab', 
    slug: 'Hijab', 
    description: 'Elegant and comfortable hijabs for every occasion.',
    image: withImageVersion('/images/hijab/h4.png')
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
    name: 'jersey',
    description: 'Elegant and lightweight hijab perfect for everyday wear.',
    price: 14.99,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: [withImageVersion('/images/hijab/h1.png')],
    colors: [COLORS[0], COLORS[1], COLORS[2]],
    features: ['Lightweight', 'Breathable', 'Elegant drape'],
    careInstructions: ['Hand wash cold', 'Dry flat'],
    dimensions: '180cm x 75cm',
    inStock: true,
    isNew: true
  },
  {
    id: '2',
    name: 'kerpp',
    description: 'Beautifully textured hijab that stays in place all day.',
    price: 12.99,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: [withImageVersion('/images/hijab/h2.png')],
    colors: [COLORS[3], COLORS[4], COLORS[5]],
    features: ['Textured', 'Non-slip', 'Comfortable'],
    careInstructions: ['Machine wash delicate', 'Air dry'],
    dimensions: '180cm x 75cm',
    inStock: true,
    isBestseller: true
  },
  {
    id: '3',
    name: 'chiffon',
    description: 'Soft and luxurious feel for special occasions.',
    price: 9.99,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: [withImageVersion('/images/hijab/h3.png')],
    colors: [COLORS[6], COLORS[7], COLORS[8]],
    features: ['Luxurious sheen', 'Soft touch', 'Formal wear'],
    careInstructions: ['Dry clean recommended'],
    dimensions: '180cm x 70cm',
    inStock: true,
    isBestseller: true
  },
  
  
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
