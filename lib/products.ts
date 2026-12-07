import {
  Smartphone, Gamepad2, Tv, Laptop, Tablet, Headphones, Watch, Camera, CookingPot,
  Lightbulb, Dumbbell, House, Wrench, Refrigerator, BedDouble, Music, PawPrint, Gem,
  type LucideIcon,
} from 'lucide-react';

// Shop-by-category grid on the home page (no item counts)
export const CATEGORIES: { label: string; icon: LucideIcon }[] = [
  { label: 'Phones', icon: Smartphone },
  { label: 'Gaming', icon: Gamepad2 },
  { label: 'TVs', icon: Tv },
  { label: 'Computing', icon: Laptop },
  { label: 'Tablets', icon: Tablet },
  { label: 'Audio', icon: Headphones },
  { label: 'Wearables', icon: Watch },
  { label: 'Cameras', icon: Camera },
  { label: 'Kitchen', icon: CookingPot },
  { label: 'Smart Home', icon: Lightbulb },
  { label: 'Fitness', icon: Dumbbell },
  { label: 'Home', icon: House },
  { label: 'Tools & Outdoor', icon: Wrench },
  { label: 'Appliances', icon: Refrigerator },
  { label: 'Furniture & Sleep', icon: BedDouble },
  { label: 'Music', icon: Music },
  { label: 'Pets', icon: PawPrint },
  { label: 'Watches & Jewelry', icon: Gem },
];

export type Shape =
  | 'phone' | 'tv' | 'console' | 'controller' | 'laptop' | 'keyboard' | 'tablet' | 'headphones'
  | 'speaker' | 'watch' | 'camera' | 'mixer' | 'airfryer' | 'vacuum' | 'doorbell';

export type Product = {
  id: string;
  name: string;
  category: string;
  options: string;
  price: number; // full price in USD
  shape: Shape;
  popular?: boolean;
};

// Generic product names only. Full prices only.
export const PRODUCTS: Product[] = [
  { id: 'phone-61', name: '6.1-inch Smartphone', category: 'Phones', options: '2 storage sizes', price: 799, shape: 'phone', popular: true },
  { id: 'phone-67', name: '6.7-inch Smartphone', category: 'Phones', options: '3 storage sizes', price: 999, shape: 'phone' },
  { id: 'console', name: 'Next-Gen Gaming Console', category: 'Gaming', options: '2 bundle options', price: 499, shape: 'console', popular: true },
  { id: 'controller', name: 'Wireless Game Controller', category: 'Gaming', options: '3 colors', price: 69, shape: 'controller' },
  { id: 'tv-65', name: '65-inch 4K Smart TV', category: 'TVs', options: '3 screen sizes', price: 649, shape: 'tv', popular: true },
  { id: 'laptop', name: '14-inch Laptop', category: 'Computing', options: '2 memory options', price: 899, shape: 'laptop' },
  { id: 'keyboard', name: 'Wireless Keyboard and Mouse Set', category: 'Computing', options: '2 colors', price: 59, shape: 'keyboard' },
  { id: 'tablet', name: '10-inch Tablet', category: 'Tablets', options: '2 storage sizes', price: 329, shape: 'tablet', popular: true },
  { id: 'headphones', name: 'Wireless Noise-Cancelling Headphones', category: 'Audio', options: '3 colors', price: 249, shape: 'headphones', popular: true },
  { id: 'speaker', name: 'Portable Bluetooth Speaker', category: 'Audio', options: '4 colors', price: 99, shape: 'speaker' },
  { id: 'watch', name: 'Fitness Smartwatch', category: 'Wearables', options: '2 case sizes', price: 229, shape: 'watch', popular: true },
  { id: 'camera', name: 'Action Camera', category: 'Cameras', options: '2 kit options', price: 279, shape: 'camera' },
  { id: 'mixer', name: 'Stand Mixer', category: 'Kitchen', options: '4 colors', price: 349, shape: 'mixer', popular: true },
  { id: 'airfryer', name: 'Air Fryer', category: 'Kitchen', options: '2 capacities', price: 129, shape: 'airfryer' },
  { id: 'vacuum', name: 'Robot Vacuum', category: 'Smart Home', options: '2 models', price: 399, shape: 'vacuum', popular: true },
  { id: 'doorbell', name: 'Smart Video Doorbell', category: 'Smart Home', options: '2 colors', price: 149, shape: 'doorbell' },
];

export const POPULAR_PRODUCTS = PRODUCTS.filter((p) => p.popular);

// Filter chips on /product: only categories that have products
export const SHOP_FILTERS = ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

export function formatPrice(n: number): string {
  return `$${n.toLocaleString('en-US')}`;
}
