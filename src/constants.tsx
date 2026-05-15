import { Product, HijabCategory, ProductColor } from './types.ts';
import { ShoppingBag, Star, Shield, Truck, Heart } from 'lucide-react';

export const CATEGORIES: { name: string; slug: HijabCategory; description: string; image: string }[] = [
  { 
    name: 'Hijab', 
    slug: 'Hijab', 
    description: 'Elegant and comfortable hijabs for every occasion.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'
  },
  { 
    name: 'Isdal', 
    slug: 'Isdal', 
    description: 'Beautiful and modest isdals for daily wear and prayer.',
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800'
  }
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
    name: 'Classic Hijab – Style 1',
    description: 'Elegant and lightweight hijab perfect for everyday wear.',
    price: 25,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: ['/images/hijab/h1.png'],
    colors: [COLORS[0], COLORS[1], COLORS[2]],
    features: ['Lightweight', 'Breathable', 'Elegant drape'],
    careInstructions: ['Hand wash cold', 'Dry flat'],
    dimensions: '180cm x 75cm',
    inStock: true,
    isNew: true
  },
  {
    id: '2',
    name: 'Classic Hijab – Style 2',
    description: 'Beautifully textured hijab that stays in place all day.',
    price: 28,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: ['/images/hijab/h2.png'],
    colors: [COLORS[3], COLORS[4], COLORS[5]],
    features: ['Textured', 'Non-slip', 'Comfortable'],
    careInstructions: ['Machine wash delicate', 'Air dry'],
    dimensions: '180cm x 75cm',
    inStock: true
  },
  {
    id: '3',
    name: 'Classic Hijab – Style 3',
    description: 'Soft and luxurious feel for special occasions.',
    price: 32,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: ['/images/hijab/h3.png'],
    colors: [COLORS[6], COLORS[7], COLORS[8]],
    features: ['Luxurious sheen', 'Soft touch', 'Formal wear'],
    careInstructions: ['Dry clean recommended'],
    dimensions: '180cm x 70cm',
    inStock: true,
    isBestseller: true
  },
  {
    id: '4',
    name: 'Classic Hijab – Style 4',
    description: 'Everyday comfort with a premium finish.',
    price: 26,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: ['/images/hijab/h4.png'],
    colors: [COLORS[9], COLORS[0], COLORS[1]],
    features: ['Stretchable', 'Pin-less style', 'Active wear'],
    careInstructions: ['Machine wash cold', 'Tumble dry low'],
    dimensions: '180cm x 80cm',
    inStock: true
  },
  {
    id: '5',
    name: 'Classic Hijab – Style 5',
    description: 'Classic style that requires minimal maintenance.',
    price: 24,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: ['/images/hijab/h5.png'],
    colors: [COLORS[2], COLORS[3], COLORS[4]],
    features: ['Easy care', 'Travel friendly', 'Breathable'],
    careInstructions: ['Hand wash', 'Do not iron'],
    dimensions: '190cm x 90cm',
    inStock: true
  },
  {
    id: '6',
    name: 'Classic Hijab – Style 6',
    description: 'Sophisticated design with a smooth finish.',
    price: 30,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: ['/images/hijab/h6.png'],
    colors: [COLORS[5], COLORS[6], COLORS[7]],
    features: ['Smooth finish', 'Elegant', 'Opaque'],
    careInstructions: ['Hand wash cold', 'Low steam iron'],
    dimensions: '180cm x 70cm',
    inStock: true,
    isNew: true
  },
  {
    id: '7',
    name: 'Classic Hijab – Style 7',
    description: 'A versatile piece for any wardrobe collection.',
    price: 27,
    category: 'Hijab',
    material: 'Premium Fabric',
    images: ['/images/hijab/h7.png'],
    colors: [COLORS[8], COLORS[9], COLORS[0]],
    features: ['Versatile', 'Durable', 'Easy to style'],
    careInstructions: ['Machine wash warm', 'Air dry'],
    dimensions: '180cm x 75cm',
    inStock: true,
    isBestseller: true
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
