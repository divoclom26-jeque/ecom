export interface ProductAttribute {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  images: string[];
  thumbnail: string;
  category: string;
  categorySlug: string;
  tags: string[];
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  brand: string;
  sku: string;
  attributes?: Record<string, string | string[]>;
  tailorId?: string;
  tailorName?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image: string;
  icon?: string;
  itemCount?: number;
  featured?: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedAttributes?: Record<string, string>;
  customTailoringDetails?: {
    tailorName: string;
    measurementMethod: string;
    neckStyle?: string;
    sleeveStyle?: string;
    liningOption?: string;
    referencePhotoUrl?: string;
  };
  unitPrice: number;
  totalPrice: number;
}

export interface CartSummary {
  items: CartItem[];
  totalQuantity: number;
  subtotal: number;
  discountTotal: number;
  taxEstimate: number;
  shippingFee: number;
  finalTotal: number;
}

export interface UserAddress {
  id: string;
  fullName: string;
  phoneNumber: string;
  streetAddress: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentStatus =
  | 'pending'
  | 'paid'
  | 'failed'
  | 'refunded';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  shippingAddress: UserAddress;
  createdAt: string;
  updatedAt: string;
}

// ==========================================
// CUSTOM TAILORING & MASTERJI DATA CONTRACTS
// ==========================================

export type TailorSpecialization =
  | "Ladies Boutique"
  | "Gents Suiting"
  | "Bridal & Festive"
  | "Kurta Specialist"
  | "Daily Casuals"
  | "Alteration & Fitting";

export interface TailorProfile {
  id: string;
  name: string;
  masterTailorName: string;
  slug: string;
  phone: string;
  city: string;
  locality: string;
  state: string;
  experienceYears: number;
  specializations: TailorSpecialization[];
  rating: number;
  reviewCount: number;
  completedStitches: number;
  turnaroundDays: number;
  startingPrice: number;
  avatar: string;
  shopImages: string[];
  isVerified: boolean;
  providesHomeVisit: boolean;
  sampleGarmentPickupSupported: boolean;
  bio: string;
}

export type MeasurementMethod =
  | "sample_garment"   // Send best-fitting old garment
  | "online_custom"    // Step-by-step measurements
  | "home_visit"       // Tailor visits home
  | "standard_size";   // Standard size (38, 40, 42, 44)

export interface MeasurementProfile {
  id: string;
  profileName: string;
  garmentType: "blouse" | "kurta" | "suit" | "trouser" | "shirt" | "lehenga";
  method: MeasurementMethod;
  measurements?: {
    chest?: number;
    waist?: number;
    hip?: number;
    shoulder?: number;
    sleeveLength?: number;
    neckFrontDepth?: number;
    neckBackDepth?: number;
    garmentLength?: number;
  };
  specialNotes?: string;
}

export interface StitchingServiceItem {
  id: string;
  tailorId: string;
  name: string;
  garmentType: "blouse" | "kurta" | "suit" | "trouser" | "shirt" | "lehenga";
  basePrice: number;
  liningIncludedPrice: number;
  turnaroundDays: number;
  image: string;
  description: string;
  neckOptions: string[];
  sleeveOptions: string[];
  includesLining?: boolean;
  bottomOptions?: string[];
  rating?: number;
  reviewCount?: number;
}

export interface DashboardMetric {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  description: string;
}
