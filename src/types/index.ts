// SoleMate AI - Type Definitions

export type UserRole = 'customer' | 'vendor';

export type ShoeSilhouette = 'khussa' | 'loafer' | 'block-heel' | 'stiletto' | 'pump' | 'sandal';

export type Material = 'premium-leather' | 'suede' | 'velvet' | 'synthetic' | 'patent-leather' | 'canvas';

export type ColorOption = 
  | 'black' | 'brown' | 'tan' | 'white' | 'red' | 'blue' | 'green' | 'purple' 
  | 'gold' | 'silver' | 'pink' | 'maroon' | 'navy' | 'beige' | 'cream';

export type Pattern = 'solid' | 'floral' | 'geometric' | 'paisley' | 'embroidered' | 'none';

export type Hardware = 'none' | 'gold-buckle' | 'silver-buckle' | 'gold-chain' | 'silver-chain' | 'pearl' | 'crystal' | 'tassel';

export type OrderStatus = 'pending' | 'confirmed' | 'in-production' | 'quality-check' | 'shipped' | 'delivered';

export interface ShoeDesign {
  id: string;
  silhouette: ShoeSilhouette;
  material: Material;
  baseColor: ColorOption;
  trimColor: ColorOption;
  pattern: Pattern;
  hardware: Hardware;
  generatedImage?: string;
  prompt?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Vendor {
  id: string;
  name: string;
  businessName: string;
  email: string;
  phone: string;
  specialties: ShoeSilhouette[];
  rating: number;
  completedOrders: number;
}

export interface Order {
  id: string;
  design: ShoeDesign;
  customer: Customer;
  vendor?: Vendor;
  size: number;
  quantity: number;
  price: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
  notes?: string;
}

export interface DesignRecipe {
  silhouette: string;
  material: string;
  baseColor: string;
  trimColor: string;
  pattern: string;
  hardware: string;
}

export const SILHOUETTE_OPTIONS: { value: ShoeSilhouette; label: string; image: string }[] = [
  { value: 'khussa', label: 'Traditional Khussa', image: '/images/silhouettes/khussa.png' },
  { value: 'loafer', label: 'Classic Loafer', image: '/images/silhouettes/loafer.png' },
  { value: 'block-heel', label: 'Block Heel', image: '/images/silhouettes/block-heel.png' },
  { value: 'stiletto', label: 'Elegant Stiletto', image: '/images/silhouettes/stiletto.png' },
  { value: 'pump', label: 'Classic Pump', image: '/images/silhouettes/pump.png' },
  { value: 'sandal', label: 'Summer Sandal', image: '/images/silhouettes/sandal.png' },
];

export const MATERIAL_OPTIONS: { value: Material; label: string; price: number }[] = [
  { value: 'premium-leather', label: 'Premium Leather', price: 15000 },
  { value: 'suede', label: 'Soft Suede', price: 12000 },
  { value: 'velvet', label: 'Luxury Velvet', price: 10000 },
  { value: 'patent-leather', label: 'Patent Leather', price: 13000 },
  { value: 'synthetic', label: 'Synthetic', price: 5000 },
  { value: 'canvas', label: 'Canvas', price: 4000 },
];

export const COLOR_OPTIONS: { value: ColorOption; label: string; hex: string }[] = [
  { value: 'black', label: 'Midnight Black', hex: '#1a1a1a' },
  { value: 'brown', label: 'Rich Brown', hex: '#8B4513' },
  { value: 'tan', label: 'Warm Tan', hex: '#D2691E' },
  { value: 'white', label: 'Pure White', hex: '#FFFFFF' },
  { value: 'red', label: 'Passion Red', hex: '#DC143C' },
  { value: 'blue', label: 'Royal Blue', hex: '#4169E1' },
  { value: 'green', label: 'Emerald Green', hex: '#228B22' },
  { value: 'purple', label: 'Royal Purple', hex: '#800080' },
  { value: 'gold', label: 'Metallic Gold', hex: '#FFD700' },
  { value: 'silver', label: 'Metallic Silver', hex: '#C0C0C0' },
  { value: 'pink', label: 'Blush Pink', hex: '#FFB6C1' },
  { value: 'maroon', label: 'Deep Maroon', hex: '#800000' },
  { value: 'navy', label: 'Navy Blue', hex: '#000080' },
  { value: 'beige', label: 'Soft Beige', hex: '#F5F5DC' },
  { value: 'cream', label: 'Ivory Cream', hex: '#FFFDD0' },
];

export const PATTERN_OPTIONS: { value: Pattern; label: string; price: number }[] = [
  { value: 'solid', label: 'Solid Color', price: 0 },
  { value: 'floral', label: 'Floral Embroidery', price: 2000 },
  { value: 'geometric', label: 'Geometric Pattern', price: 1500 },
  { value: 'paisley', label: 'Paisley Design', price: 1800 },
  { value: 'embroidered', label: 'Custom Embroidery', price: 2500 },
  { value: 'none', label: 'No Pattern', price: 0 },
];

export const HARDWARE_OPTIONS: { value: Hardware; label: string; price: number }[] = [
  { value: 'none', label: 'No Hardware', price: 0 },
  { value: 'gold-buckle', label: 'Gold Buckle', price: 800 },
  { value: 'silver-buckle', label: 'Silver Buckle', price: 800 },
  { value: 'gold-chain', label: 'Gold Chain', price: 1200 },
  { value: 'silver-chain', label: 'Silver Chain', price: 1200 },
  { value: 'pearl', label: 'Pearl Accent', price: 1500 },
  { value: 'crystal', label: 'Crystal Detail', price: 2000 },
  { value: 'tassel', label: 'Decorative Tassel', price: 600 },
];

export const SHOE_SIZES = [35, 36, 37, 38, 39, 40, 41, 42, 43];

export const STATUS_LABELS: Record<OrderStatus, string> = {
  'pending': 'Order Pending',
  'confirmed': 'Order Confirmed',
  'in-production': 'In Production',
  'quality-check': 'Quality Check',
  'shipped': 'Shipped',
  'delivered': 'Delivered',
};

export const STATUS_COLORS: Record<OrderStatus, string> = {
  'pending': 'bg-yellow-500',
  'confirmed': 'bg-blue-500',
  'in-production': 'bg-purple-500',
  'quality-check': 'bg-orange-500',
  'shipped': 'bg-indigo-500',
  'delivered': 'bg-green-500',
};
