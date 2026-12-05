import React from 'react';
import {
  Coffee,
  Cookie,
  Droplets,
  Milk,
  Package,
  Sparkles,
  Wheat,
} from 'lucide-react';
import { ProductCategory } from '../../types';
import { CATEGORY_COLOR_MAP } from '../../utils/formatters';

interface ProductThumbProps {
  category: ProductCategory;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const ICON_MAP: Record<ProductCategory, React.FC<{ className?: string }>> = {
  Beverages: Coffee,
  Snacks: Cookie,
  Dairy: Milk,
  'Rice & Grains': Wheat,
  'Personal Care': Sparkles,
  'Household Essentials': Package,
  'Cooking Essentials': Droplets,
};

export const ProductThumb: React.FC<ProductThumbProps> = ({
  category,
  name,
  size = 'md',
}) => {
  const palette = CATEGORY_COLOR_MAP[category];
  const Icon = ICON_MAP[category];
  const dims =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
      ? 'w-14 h-14 rounded-xl'
      : 'w-10 h-10 rounded-lg';
  const iconDim = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';

  return (
    <div
      className={`${dims} flex items-center justify-center shrink-0 border border-black/5`}
      style={{ backgroundColor: palette.bg, color: palette.accent }}
      title={`${name} (${category})`}
    >
      <Icon className={iconDim} />
    </div>
  );
};
