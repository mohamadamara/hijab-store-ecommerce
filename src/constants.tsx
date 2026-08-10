import { Product, HijabCategory, ProductColor } from './types.ts';
import { ShoppingBag, Star, Shield, Truck, Heart } from 'lucide-react';
import { withImageVersion } from './utils/imageUrl.ts';

export const CATEGORIES: { name: string; slug: HijabCategory; description: string; image: string }[] = [
  { 
    name: 'Hijab', 
    slug: 'Hijab', 
    description: 'Elegant and comfortable hijabs for every occasion.',
    image: withImageVersion('/images/hijab/h4.jpeg')
  },
  
];

// Flat shipping fee (EUR) applied to every order (Germany-wide delivery)
export const SHIPPING_FEE = 5;

export const COLORS: ProductColor[] = [
  { name: 'Rose Gold',       hex: '#E5B39B' },
  { name: 'Champagne',       hex: '#F7E7CE' },
  { name: 'Burgundy',        hex: '#800020' },
  { name: 'Sage Green',      hex: '#9C9F84' },
  { name: 'Midnight Black',  hex: '#1A1A1A' },
  { name: 'Pearl White',     hex: '#FBFCF8' },
  { name: 'Latte',           hex: '#C5A08E' },
  // Shared palette used across all three hijab types
  { name: 'Black',           hex: '#1C1C1C' },
  { name: 'Beige / Taupe',   hex: '#C5AD97' },
  { name: 'Navy',            hex: '#1B2A6B' },
  { name: 'Dusty Pink',      hex: '#D4A5A5' },
  { name: 'Olive Green',     hex: '#6B7645' },
  { name: 'Off White / Cream', hex: '#F5F0E8' },
  { name: 'Beige',           hex: '#C8B49A' },
  { name: 'Chocolate Brown', hex: '#4A2C1A' },
  { name: 'Light Grey',      hex: '#C8C8C8' },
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
    // Premium Cotton Jersey: Black · Beige/Taupe · Navy · Dusty Pink · Olive Green
    colors: [
      { name: 'Black',         hex: '#1C1C1C' },
      { name: 'Beige / Taupe', hex: '#C5AD97' },
      { name: 'Navy',          hex: '#1B2A6B' },
      { name: 'Dusty Pink',    hex: '#D4A5A5' },
      { name: 'Olive Green',   hex: '#6B7645' },
    ],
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
    // Crepe: Black · Beige · Navy · Chocolate Brown · Light Grey
    colors: [
      { name: 'Black',            hex: '#1C1C1C' },
      { name: 'Beige',            hex: '#C8B49A' },
      { name: 'Navy',             hex: '#1B2A6B' },
      { name: 'Chocolate Brown',  hex: '#4A2C1A' },
      { name: 'Light Grey',       hex: '#C8C8C8' },
    ],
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
    // Chiffon: Black · Off White/Cream · Beige/Taupe · Dusty Pink · Olive Green
    colors: [
      { name: 'Black',            hex: '#1C1C1C' },
      { name: 'Off White / Cream', hex: '#F5F0E8' },
      { name: 'Beige / Taupe',    hex: '#C5AD97' },
      { name: 'Dusty Pink',       hex: '#D4A5A5' },
      { name: 'Olive Green',      hex: '#6B7645' },
    ],
    features: ['Luxurious sheen', 'Soft touch', 'Formal wear'],
    careInstructions: ['Dry clean recommended'],
    dimensions: '180cm x 70cm',
    inStock: true,
    isBestseller: true
  },
  {
    id: '4',
    name: 'theta',
    description: 'Versatile and refined hijab in timeless monochrome shades.',
    price: 13.99,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: [withImageVersion('/images/hijab/theta-white.jpeg')],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#1C1C1C' },
    ],
    features: ['Versatile', 'Soft touch', 'Everyday wear'],
    careInstructions: ['Machine wash delicate', 'Air dry'],
    dimensions: '180cm x 75cm',
    inStock: true,
    isNew: true
  },
  {
    id: '5',
    name: 'shawl',
    description: 'Draped jersey shawl hijab with a full range of everyday colors.',
    price: 13.99,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: [withImageVersion('/images/hijab/jersey-navy.jpeg')],
    colors: [
      { name: 'Black',       hex: '#1C1C1C' },
      { name: 'White',       hex: '#FFFFFF' },
      { name: 'Beige',       hex: '#C8B49A' },
      { name: 'Navy',        hex: '#1B2A6B' },
      { name: 'Dusty Pink',  hex: '#D4A5A5' },
      { name: 'Olive Green', hex: '#6B7645' },
    ],
    features: ['Elegant drape', 'Soft touch', 'Everyday wear'],
    careInstructions: ['Machine wash delicate', 'Air dry'],
    dimensions: '180cm x 75cm',
    inStock: true,
    isNew: true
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
