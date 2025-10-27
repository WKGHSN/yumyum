'use client';

import { useState, useMemo } from 'react';
import { useAppDispatch } from '@/lib/redux/hooks';
import { addToCart } from '@/lib/redux/cartSlice';
import { Dish, Category } from '@/types';
import { getAllDishes, getDishesByCategory } from '@/lib/utils/dishUtils';

// Components
import Header from '@/components/layout/Header';
import Hero from '@/components/layout/Hero';
import Footer from '@/components/layout/Footer';
import CategoryList from '@/components/ui/CategoryList';
import DishCard from '@/components/ui/DishCard';
import DishDetails from '@/components/ui/DishDetails';
import Cart from '@/components/ui/Cart';
import CheckoutForm from '@/components/ui/CheckoutForm';
import UserProfile from '@/components/ui/UserProfile';
import ChatAssistant from '@/components/ui/ChatAssistant';

export default function Home() {
  const dispatch = useAppDispatch();

  // UI State
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Всі'>('Всі');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Get dishes based on selected category
  const dishes = useMemo(() => {
    if (selectedCategory === 'Всі') {
      return getAllDishes();
    }
    return getDishesByCategory(selectedCategory);
  }, [selectedCategory]);

  // Handlers
  const handleAddToCart = (dish: Dish, quantity: number = 1) => {
    dispatch(addToCart({ dish, quantity }));
    
    // Show toast notification (можна додати бібліотеку toast)
    const toast = document.createElement('div');
    toast.className = 'fixed top-24 right-4 bg-green-500 text-white px-6 py-3 rounded-xl shadow-xl z-50 animate-slideUp';
    toast.textContent = `✅ ${dish.name} додано в кошик!`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.remove();
    }, 3000);
  };

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header
        onCartClick={() => setIsCartOpen(true)}
        onProfileClick={() => setIsProfileOpen(true)}
        onChatClick={() => setIsChatOpen(true)}
      />

      {/* Hero Section */}
      <Hero />

      {/* Menu Section */}
      <main className="flex-1 container mx-auto px-4 py-12" id="menu">
        {/* Category Filter */}
        <CategoryList
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {dishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onDetailsClick={setSelectedDish}
              onAddToCart={(dish) => handleAddToCart(dish, 1)}
            />
          ))}
        </div>

        {/* Empty State */}
        {dishes.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">😕</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Страв не знайдено
            </h3>
            <p className="text-gray-600">
              Спробуйте обрати іншу категорію
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      {selectedDish && (
        <DishDetails
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />

      <CheckoutForm
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <UserProfile
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      {isChatOpen && (
        <ChatAssistant
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
        />
      )}
    </div>
  );
}
