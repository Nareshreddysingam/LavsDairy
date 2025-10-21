export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string; // Added for authentication
  role: 'user' | 'admin';
  addresses: Address[];
  createdAt: Date;
}

export interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'pure-milk' | 'badham-milk' | 'flavored-shake' | 'dry-fruits-shake';
  price: number;
  size: string;
  image: string;
  inStock: boolean;
  quantity: number;
  features: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  address: Address;
  paymentMethod: 'cod' | 'upi' | 'bank' | 'razorpay' | 'stripe';
  status: 'pending' | 'confirmed' | 'processing' | 'delivered' | 'cancelled';
  createdAt: Date;
  deliveryTime?: Date;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}