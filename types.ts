import { LucideIcon } from 'lucide-react';

export enum ScreenState {
  ATTRACT = 'ATTRACT',
  HOME = 'HOME',
  BOWLING = 'BOWLING',
  LASER = 'LASER',
  ESCAPE = 'ESCAPE',
  VR = 'VR',
  KARAOKE = 'KARAOKE',
  ARCADE = 'ARCADE',
  SNACK = 'SNACK',
  MAP = 'MAP'
}

export interface AppConfig {
  attractTitle: string;
  attractSubtitle: string;
  menuTitle: string;
  menuSubtitle: string;
}

export interface PricePlan {
  title: string;
  price: string;
  detail: string;
}

export interface PreviewItem {
  title: string;
  image: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  color: string; // Tailwind color class snippet (e.g., 'pink')
  screen: ScreenState;
  price?: string; // Legacy simple price (optional now)
  pricePlans?: PricePlan[]; // New multiple pricing plans
  previewItems?: PreviewItem[]; // New gallery/preview items
  waitingTime?: string;
  players?: string;
}

export interface SnackItem {
  id: number;
  name: string;
  price: string;
  category: 'food' | 'drink' | 'combo';
  image: string;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: string;
}

export interface Order {
  id: string;
  tableId: number;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  timestamp: number;
}

export interface EscapeRoom {
  id: string;
  name: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  theme: 'Horror' | 'Adventure' | 'Detective';
  duration: string;
  nextSlot: string;
}