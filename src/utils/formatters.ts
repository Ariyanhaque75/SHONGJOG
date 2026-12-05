import { ExpiryBucket, ProductCategory, StockStatus } from '../types';

export const REFERENCE_TODAY = new Date('2026-12-05T10:00:00');

export function formatBDT(amount: number): string {
  const rounded = Math.round(amount);
  return `৳${rounded.toLocaleString('en-IN')}`;
}

export function getDaysRemaining(expiryDate: string, fromDate: Date = REFERENCE_TODAY): number {
  const target = new Date(`${expiryDate}T00:00:00`);
  const base = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const diffMs = target.getTime() - base.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function getExpiryBucket(daysRemaining: number): ExpiryBucket {
  if (daysRemaining < 0) return 'Expired';
  if (daysRemaining <= 7) return 'Within 7 Days';
  if (daysRemaining <= 30) return 'Within 30 Days';
  return 'Safe';
}

export function getStockStatus(currentStock: number, minStockLevel: number): StockStatus {
  if (currentStock <= 0) return 'Out of Stock';
  if (currentStock <= minStockLevel) return 'Low Stock';
  return 'In Stock';
}

export function getExpiryRecommendation(daysRemaining: number): {
  action: string;
  urgency: 'danger' | 'warning' | 'info' | 'success';
} {
  if (daysRemaining < 0) {
    return { action: 'Remove expired stock', urgency: 'danger' };
  }
  if (daysRemaining <= 4) {
    return { action: 'Apply a discount', urgency: 'danger' };
  }
  if (daysRemaining <= 7) {
    return { action: 'Prioritize selling', urgency: 'warning' };
  }
  if (daysRemaining <= 20) {
    return { action: 'Contact distributor', urgency: 'info' };
  }
  if (daysRemaining <= 30) {
    return { action: 'Monitor sell-through', urgency: 'info' };
  }
  return { action: 'Healthy shelf life', urgency: 'success' };
}

export function formatDateShort(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Beverages',
  'Snacks',
  'Dairy',
  'Rice & Grains',
  'Personal Care',
  'Household Essentials',
  'Cooking Essentials',
];

export const CATEGORY_COLOR_MAP: Record<
  ProductCategory,
  { bg: string; text: string; accent: string; short: string }
> = {
  Beverages: { bg: '#EBF8F2', text: '#104B36', accent: '#16A36A', short: 'BEV' },
  Snacks: { bg: '#FEF3C7', text: '#92400E', accent: '#D97706', short: 'SNK' },
  Dairy: { bg: '#E0F2FE', text: '#075985', accent: '#0284C7', short: 'DRY' },
  'Rice & Grains': { bg: '#F3E8FF', text: '#6B21A8', accent: '#9333EA', short: 'RCE' },
  'Personal Care': { bg: '#FCE7F3', text: '#9D174D', accent: '#DB2777', short: 'PRC' },
  'Household Essentials': { bg: '#E2E8F0', text: '#334155', accent: '#475569', short: 'HLD' },
  'Cooking Essentials': { bg: '#FFEDD5', text: '#9A3412', accent: '#EA580C', short: 'CKG' },
};
