export interface ProductVariant {
  id: string;
  size: string; // e.g. "900 ml", "1 Litre", "5 Litres"
  sku: string;
  price: number;
  mrp: number;
  stock: number;
  image?: string;
  weightKg?: number;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userEmail: string;
  rating: number; // 1 to 5
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  status: 'approved' | 'pending' | 'rejected';
  helpfulCount: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  tagline: string;
  viscosity: string; // e.g. "20W40", "10W40", "10W30", "EP90"
  engineType: '4T (4-Stroke)' | '2T (2-Stroke)' | 'Scooter / CVT' | 'Universal';
  productType: 'Fully Synthetic' | 'Semi Synthetic' | 'Premium Mineral';
  apiRating: string; // e.g. "API SM", "API SN", "API SL", "GL-4"
  jasoRating: string; // e.g. "JASO MA2", "JASO MB", "JASO MA"
  category: string;
  shortDescription: string;
  description: string;
  keyBenefits: string[];
  applications: string[];
  compatibility: string[];
  images: string[];
  featured: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  active: boolean;
  rating: number;
  reviewCount: number;
  specifications: ProductSpecification[];
  variants: ProductVariant[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  iconName: string;
  productCount: number;
}

export interface CartItem {
  productId: string;
  product: Product;
  variantId: string;
  variant: ProductVariant;
  quantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Packed'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled'
  | 'Refunded';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  variantSize: string;
  sku: string;
  price: number;
  mrp: number;
  quantity: number;
  subtotal: number;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  date: string;
  description: string;
  location?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  shippingAddress: Address;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  shippingFee: number;
  taxAmount: number;
  totalAmount: number;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'COD';
  paymentStatus: 'Pending' | 'Paid' | 'Failed' | 'Refunded';
  paymentTransactionId?: string;
  status: OrderStatus;
  trackingNumber?: string;
  courierPartner?: string;
  estimatedDeliveryDate: string;
  timeline: OrderTimelineEvent[];
  notes?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  expiryDate: string;
  active: boolean;
  usageCount: number;
  description: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
  role: 'customer' | 'admin';
  joinedDate: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  whatsappNumber: string;
  whatsappDefaultMsg: string;
  announcementText: string;
  heroHeadline: string;
  heroSubheadline: string;
  businessHours: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  freeShippingThreshold: number;
  taxRatePercent: number;
}
