'use client';

import { Category } from '@/types';
import { CATEGORIES } from '@/lib/data/categories';

interface CategoryListProps {
  selectedCategory: Category | 'Всі';
  onSelectCategory: (category: Category | 'Всі') => void;
}

export default function CategoryList({ selectedCategory, onSelectCategory }: CategoryListProps) {
  const allCategories: (Category | 'Всі')[] = ['Всі', ...CATEGORIES];

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Категорії</h2>
      
      <div className="flex flex-wrap gap-3">
        {allCategories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`
              px-6 py-3 rounded-xl font-medium transition-all duration-300
              ${selectedCategory === category
                ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-pink-50 hover:text-primary-600 shadow-soft'
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
