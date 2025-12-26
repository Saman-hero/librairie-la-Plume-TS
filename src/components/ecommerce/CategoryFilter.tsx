'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Category } from '@/types';

interface CategoryFilterProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
  productCounts?: Record<string, number>;
}

const categories: { value: Category; label: string; icon: string }[] = [
  { value: 'all', label: 'Tous les produits', icon: '📚' },
  { value: 'livre', label: 'Livres', icon: '📖' },
  { value: 'papeterie', label: 'Papeterie', icon: '📝' },
  { value: 'carnet', label: 'Carnets', icon: '📓' },
  { value: 'stylo', label: 'Stylos', icon: '✒️' },
];

export function CategoryFilter({ activeCategory, onCategoryChange, productCounts }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((category) => {
        const count = productCounts?.[category.value] || 0;
        const isActive = activeCategory === category.value;
        
        return (
          <Button
            key={category.value}
            variant={isActive ? 'default' : 'outline'}
            className={`flex items-center space-x-2 ${
              isActive 
                ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600' 
                : 'hover:border-blue-600 hover:text-blue-600'
            }`}
            onClick={() => onCategoryChange(category.value)}
          >
            <span>{category.icon}</span>
            <span>{category.label}</span>
            {count > 0 && (
              <Badge variant={isActive ? 'secondary' : 'outline'} className="ml-1">
                {count}
              </Badge>
            )}
          </Button>
        );
      })}
    </div>
  );
}