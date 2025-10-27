'use client';

import { Dish } from '@/types';
import Image from 'next/image';
import { useState } from 'react';

interface DishCardProps {
  dish: Dish;
  onDetailsClick: (dish: Dish) => void;
  onAddToCart: (dish: Dish) => void;
}

export default function DishCard({ dish, onDetailsClick, onAddToCart }: DishCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-card hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer">
      <div 
        className="relative h-56 bg-gradient-to-br from-pink-50 to-pink-100 overflow-hidden"
        onClick={() => onDetailsClick(dish)}
      >
        <Image
          src={imageError ? '/images/hero.svg' : dish.img}
          alt={dish.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          onError={() => setImageError(true)}
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-primary-600 font-semibold">{dish.price} ₴</span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 
          className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors"
          onClick={() => onDetailsClick(dish)}
        >
          {dish.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {dish.desc}
        </p>
        
        <div className="flex items-center justify-between gap-2">
          {dish.weight && (
            <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {dish.weight}г
            </span>
          )}
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(dish);
            }}
            className="flex-1 bg-gradient-to-r from-primary-500 to-pink-500 text-white px-4 py-2.5 rounded-xl font-medium hover:from-primary-600 hover:to-pink-600 transition-all duration-300 hover:shadow-lg active:scale-95"
          >
            Додати
          </button>
        </div>
      </div>
    </div>
  );
}
