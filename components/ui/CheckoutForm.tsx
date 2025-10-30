'use client';

import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';
import { addOrder } from '@/lib/redux/authSlice';
import { clearCart } from '@/lib/redux/cartSlice';
import { X, Wallet, CreditCard } from 'lucide-react';
import { Order } from '@/types';

interface CheckoutFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutForm({ isOpen, onClose }: CheckoutFormProps) {
  const dispatch = useAppDispatch();
  const { items, totalAmount } = useAppSelector((state) => state.cart);
  const { user } = useAppSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: '',
    email: user?.email || '',
    address: user?.address || '',
    comment: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'cash_on_delivery' | 'card_on_delivery'>('cash_on_delivery');
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      return;
    }
    
    setIsProcessing(true);

    // Симуляція обробки замовлення
    setTimeout(() => {
      const order: Order = {
        id: Date.now().toString(),
        userId: user?.id || 'guest',
        items: items,
        totalAmount: totalAmount,
        address: formData.address,
        status: 'pending',
        createdAt: new Date().toISOString(),
        paymentMethod: paymentMethod,
      };

      dispatch(addOrder(order));
      dispatch(clearCart());
      
      setIsProcessing(false);
      
      // Show success popup instead of alert
      const successPopup = document.createElement('div');
      successPopup.className = 'fixed top-24 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl z-[100] animate-slideUp p-6 max-w-md mx-4';
      successPopup.innerHTML = `
        <div class="text-center">
          <div class="text-6xl mb-4">✅</div>
          <h3 class="text-2xl font-bold text-gray-800 mb-2">Замовлення підтверджено!</h3>
          <p class="text-gray-600 mb-4">Очікуйте дзвінка від менеджера для уточнення деталей доставки.</p>
          <div class="bg-primary-50 rounded-xl p-4 mb-4">
            <p class="text-sm text-gray-700"><strong>Номер замовлення:</strong> #${order.id.slice(-6)}</p>
            <p class="text-sm text-gray-700"><strong>Сума:</strong> ${totalAmount} ₴</p>
          </div>
        </div>
      `;
      document.body.appendChild(successPopup);
      
      setTimeout(() => {
        successPopup.remove();
      }, 5000);
      
      onClose();
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Validate phone - only numbers
    if (name === 'phone') {
      const numbersOnly = value.replace(/[^0-9+]/g, '');
      setFormData({
        ...formData,
        [name]: numbersOnly,
      });
      if (errors.phone) {
        setErrors({ ...errors, phone: undefined });
      }
      return;
    }
    
    // Validate email
    if (name === 'email') {
      setFormData({
        ...formData,
        [name]: value,
      });
      if (value && errors.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(value)) {
          setErrors({ ...errors, email: undefined });
        }
      }
      return;
    }
    
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = (): boolean => {
    const newErrors: { email?: string; phone?: string } = {};
    
    // Validate email if provided
    if (formData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Введіть коректний email';
      }
    }
    
    // Validate phone
    if (!formData.phone || formData.phone.length < 10) {
      newErrors.phone = 'Введіть коректний номер телефону';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-4 flex items-center justify-between z-10 rounded-t-3xl">
          <h2 className="text-2xl font-bold">Оформлення замовлення</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Контактна інформація */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Контактна інформація</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ім&apos;я *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Введіть ваше ім'я"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Телефон *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="+380 XX XXX XX XX"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email (необов&apos;язково)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                )}
              </div>
            </div>
          </div>

          {/* Адреса доставки */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Адреса доставки</h3>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              placeholder="Вулиця, будинок, квартира"
            />
          </div>

          {/* Коментар */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Коментар до замовлення
            </label>
            <textarea
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
              placeholder="Додаткові побажання..."
            />
          </div>

          {/* Спосіб оплати */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Спосіб оплати</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Готівка */}
              <button
                type="button"
                onClick={() => setPaymentMethod('cash_on_delivery')}
                className={`p-5 border-2 rounded-xl flex flex-col items-center gap-3 transition-all ${
                  paymentMethod === 'cash_on_delivery'
                    ? 'border-primary-500 bg-primary-50 shadow-lg'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Wallet className="w-10 h-10 text-gray-700" />
                <div className="text-center">
                  <span className="font-semibold text-base block">Готівка</span>
                  <span className="text-xs text-gray-500">При отриманні</span>
                </div>
              </button>

              {/* Картка кур'єру */}
              <button
                type="button"
                onClick={() => setPaymentMethod('card_on_delivery')}
                className={`p-5 border-2 rounded-xl flex flex-col items-center gap-3 transition-all ${
                  paymentMethod === 'card_on_delivery'
                    ? 'border-primary-500 bg-primary-50 shadow-lg'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CreditCard className="w-10 h-10 text-gray-700" />
                <div className="text-center">
                  <span className="font-semibold text-base block">Картка кур&apos;єру</span>
                  <span className="text-xs text-gray-500">При отриманні</span>
                </div>
              </button>
            </div>
          </div>

          {/* Підсумок */}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-semibold text-gray-800">Загальна сума:</span>
              <span className="text-3xl font-bold text-primary-600">{totalAmount} ₴</span>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className={`w-full bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-xl ${
                isProcessing
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:from-primary-600 hover:to-pink-600 active:scale-95'
              }`}
            >
              {isProcessing ? 'Обробка...' : 'Підтвердити замовлення'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
