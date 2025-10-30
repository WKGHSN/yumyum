'use client';

import { useAppSelector } from '@/lib/redux/hooks';
import { ShoppingCart, User, Send } from 'lucide-react';

interface HeaderProps {
  onCartClick: () => void;
  onProfileClick: () => void;
  onChatClick: () => void;
}

export default function Header({ onCartClick, onProfileClick, onChatClick }: HeaderProps) {
  const { totalItems } = useAppSelector((state) => state.cart);
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md shadow-soft">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="text-4xl">🍽️</div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-pink-600 bg-clip-text text-transparent">
                YumYum
              </h1>
              <p className="text-xs text-gray-600">Доставка готових страв</p>
            </div>
          </button>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Telegram Button */}
            <a
              href="https://t.me/Smachnooo_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-all font-medium"
            >
              <Send className="w-5 h-5" />
              <span className="hidden md:inline">Telegram</span>
            </a>

            {/* Mobile Telegram Icon */}
            <a
              href="https://t.me/Smachnooo_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-all"
            >
              <Send className="w-5 h-5" />
            </a>

            {/* AI Chat Button */}
            <button
              onClick={onChatClick}
              className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl transition-all shadow-lg hover:shadow-xl"
              title="ШІ-Асистент"
            >
              🤖
            </button>

            {/* Profile Button */}
            <button
              onClick={onProfileClick}
              className="relative p-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all"
              title={isAuthenticated ? user?.name : 'Профіль'}
            >
              <User className="w-5 h-5 text-gray-700" />
              {isAuthenticated && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative p-3 bg-gradient-to-r from-primary-500 to-pink-500 hover:from-primary-600 hover:to-pink-600 text-white rounded-xl transition-all shadow-lg hover:shadow-xl"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
