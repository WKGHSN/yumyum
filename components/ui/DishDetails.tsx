'use client';

import { Dish } from '@/types';
import Image from 'next/image';
import { useState } from 'react';
import { X } from 'lucide-react';

interface DishDetailsProps {
  dish: Dish;
  onClose: () => void;
  onAddToCart: (dish: Dish, quantity: number) => void;
}

export default function DishDetails({ dish, onClose, onAddToCart }: DishDetailsProps) {
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(dish, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp">
        {/* Заголовок */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-gray-800">Деталі страви</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Зображення */}
        <div className="relative h-80 bg-gradient-to-br from-pink-50 to-pink-100">
          <Image
            src={imageError ? '/images/hero.svg' : dish.img}
            alt={dish.name}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
          />
        </div>

        {/* Контент */}
        <div className="p-6">
          {/* Назва та категорія */}
          <div className="mb-4">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="text-3xl font-bold text-gray-800">{dish.name}</h3>
              <div className="bg-gradient-to-r from-primary-500 to-pink-500 text-white px-4 py-2 rounded-xl font-bold text-xl whitespace-nowrap">
                {dish.price} ₴
              </div>
            </div>
            {dish.category && (
              <span className="inline-block bg-pink-100 text-primary-600 px-3 py-1 rounded-full text-sm font-medium">
                {dish.category}
              </span>
            )}
          </div>

          {/* Опис */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Опис</h4>
            <p className="text-gray-600 leading-relaxed">{dish.desc}</p>
          </div>

          {/* Вага */}
          {dish.weight && (
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Вага</h4>
              <p className="text-gray-600">{dish.weight} грам</p>
            </div>
          )}

          {/* Інгредієнти */}
          {dish.ingredients && dish.ingredients.length > 0 && (
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Склад</h4>
              <div className="flex flex-wrap gap-2">
                {dish.ingredients.map((ingredient, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Вибір кількості */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">Кількість</h4>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-xl transition-colors"
              >
                −
              </button>
              <span className="text-2xl font-bold text-gray-800 min-w-[3rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-xl transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Підсумкова ціна та кнопка */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-gray-100">
            <div>
              <p className="text-sm text-gray-600">Загальна вартість:</p>
              <p className="text-3xl font-bold text-primary-600">
                {dish.price * quantity} ₴
              </p>
            </div>
            <button
              onClick={handleAddToCart}
              className="bg-gradient-to-r from-primary-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-primary-600 hover:to-pink-600 transition-all duration-300 hover:shadow-xl active:scale-95"
            >
              Додати в кошик
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
