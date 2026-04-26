export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: HijabCategory;
  material: string;
  images: string[];
  colors: ProductColor[];
  features: string[];
  careInstructions: string[];
  dimensions: string;
  inStock: boolean;
  isNew?: boolean;
  isSale?: boolean;
  isBestseller?: boolean;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export type HijabCategory = 'Chiffon' | 'Satin' | 'Cotton' | 'Silk' | 'Jersey' | 'Instant';

export interface CartItem extends Product {
  quantity: number;
  selectedColor: ProductColor;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered';
  paymentMethod: 'card' | 'bank_transfer';
  paymentProofUrl?: string;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  createdAt: any;
}
