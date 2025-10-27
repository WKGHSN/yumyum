'use client';

import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';
import { addOrder } from '@/lib/redux/authSlice';
import { clearCart } from '@/lib/redux/cartSlice';
import { X, CreditCard, Smartphone, Wallet } from 'lucide-react';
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

  const [paymentMethod, setPaymentMethod] = useState<'google_pay' | 'apple_pay' | 'cash_on_delivery'>('cash_on_delivery');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
      alert('✅ Замовлення успішно оформлено! Очікуйте дзвінка від менеджера.');
      onClose();
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="+380 XX XXX XX XX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="your@email.com"
                />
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Google Pay */}
              <button
                type="button"
                onClick={() => setPaymentMethod('google_pay')}
                className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  paymentMethod === 'google_pay'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Smartphone className="w-8 h-8 text-gray-700" />
                <span className="font-medium text-sm">Google Pay</span>
                <span className="text-xs text-gray-500">(Доступно)</span>
              </button>

              {/* Apple Pay */}
              <button
                type="button"
                onClick={() => setPaymentMethod('apple_pay')}
                className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  paymentMethod === 'apple_pay'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CreditCard className="w-8 h-8 text-gray-700" />
                <span className="font-medium text-sm">Apple Pay</span>
                <span className="text-xs text-gray-500">(Доступно)</span>
              </button>

              {/* Готівка */}
              <button
                type="button"
                onClick={() => setPaymentMethod('cash_on_delivery')}
                className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  paymentMethod === 'cash_on_delivery'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Wallet className="w-8 h-8 text-gray-700" />
                <span className="font-medium text-sm">Готівка</span>
                <span className="text-xs text-gray-500">(При отриманні)</span>
              </button>
            </div>

            {/* Інструкції з підключення платіжних систем */}
            <div className="mt-4 p-4 bg-blue-50 rounded-xl text-sm text-gray-700">
              <p className="font-semibold mb-2">💡 Підключення платіжних систем:</p>
              <ul className="space-y-1 text-xs">
                <li>• <strong>Google Pay:</strong> Використайте Google Pay API з merchant ID</li>
                <li>• <strong>Apple Pay:</strong> Зареєструйте Merchant ID в Apple Developer</li>
                <li>• Додайте відповідні скрипти та обробники подій</li>
              </ul>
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
