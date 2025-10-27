'use client';

import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';
import { removeFromCart, updateQuantity } from '@/lib/redux/cartSlice';
import { X, ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export default function Cart({ isOpen, onClose, onCheckout }: CartProps) {
  const dispatch = useAppDispatch();
  const { items, totalItems, totalAmount } = useAppSelector((state) => state.cart);

  if (!isOpen) return null;

  const handleUpdateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleCheckout = () => {
    onCheckout();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Cart Panel */}
      <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-slideLeft">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6" />
            <h2 className="text-xl font-bold">Кошик</h2>
            {totalItems > 0 && (
              <span className="bg-white text-primary-600 px-3 py-1 rounded-full text-sm font-bold">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCart className="w-24 h-24 text-gray-300 mb-4" />
              <p className="text-xl font-semibold text-gray-600 mb-2">
                Кошик порожній
              </p>
              <p className="text-gray-500">
                Додайте щось смачненьке!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-50 rounded-2xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-4">
                    {/* Image */}
                    <div className="relative w-24 h-24 bg-white rounded-xl overflow-hidden flex-shrink-0">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="text-primary-600 font-bold mb-3">
                        {item.price} ₴
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <Minus className="w-4 h-4 text-gray-600" />
                          </button>
                          <span className="w-8 text-center font-semibold text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <Plus className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>

                        <button
                          onClick={() => dispatch(removeFromCart(item.id))}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Subtotal */}
                  <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between items-center">
                    <span className="text-sm text-gray-600">Сума:</span>
                    <span className="font-bold text-gray-800">
                      {item.price * item.quantity} ₴
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 p-6 bg-white">
            <div className="mb-4 space-y-2">
              <div className="flex justify-between items-center text-gray-600">
                <span>Всього позицій:</span>
                <span className="font-semibold">{totalItems}</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold text-gray-800">
                <span>До сплати:</span>
                <span className="text-primary-600">{totalAmount} ₴</span>
              </div>
            </div>
            
            <button
              onClick={handleCheckout}
              className="w-full bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-4 rounded-xl font-bold text-lg hover:from-primary-600 hover:to-pink-600 transition-all duration-300 hover:shadow-xl active:scale-95"
            >
              Оформити замовлення
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
