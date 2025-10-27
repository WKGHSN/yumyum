'use client';

import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';
import { login, logout, updateUser } from '@/lib/redux/authSlice';
import { X, User as UserIcon, Package, Settings, LogOut, Mail, MapPin } from 'lucide-react';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UserProfile({ isOpen, onClose }: UserProfileProps) {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, orders } = useAppSelector((state) => state.auth);
  
  const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    address: user?.address || '',
  });

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Симуляція входу (в реальному проєкті - API запит)
    const newUser = {
      id: Date.now().toString(),
      email: loginForm.email,
      name: loginForm.email.split('@')[0],
      address: '',
    };
    dispatch(login(newUser));
    setLoginForm({ email: '', password: '' });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Симуляція реєстрації
    const newUser = {
      id: Date.now().toString(),
      email: registerForm.email,
      name: registerForm.name,
      address: '',
    };
    dispatch(login(newUser));
    setRegisterForm({ name: '', email: '', password: '' });
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(updateUser(profileForm));
    setIsEditing(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    onClose();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Очікує';
      case 'processing':
        return 'Готується';
      case 'delivered':
        return 'Доставлено';
      case 'cancelled':
        return 'Скасовано';
      default:
        return status;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <UserIcon className="w-6 h-6" />
            <h2 className="text-2xl font-bold">
              {isAuthenticated ? 'Профіль' : 'Вхід / Реєстрація'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-5rem)]">
          {!isAuthenticated ? (
            // Login/Register Forms
            <div className="p-6">
              {/* Tabs */}
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setIsLoginMode(true)}
                  className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                    isLoginMode
                      ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Вхід
                </button>
                <button
                  onClick={() => setIsLoginMode(false)}
                  className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                    !isLoginMode
                      ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Реєстрація
                </button>
              </div>

              {isLoginMode ? (
                // Login Form
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Пароль
                    </label>
                    <input
                      type="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="••••••••"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:from-primary-600 hover:to-pink-600 transition-all"
                  >
                    Увійти
                  </button>
                </form>
              ) : (
                // Register Form
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ім&apos;я
                    </label>
                    <input
                      type="text"
                      value={registerForm.name}
                      onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Ваше ім&apos;я"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Пароль
                    </label>
                    <input
                      type="password"
                      value={registerForm.password}
                      onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="••••••••"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:from-primary-600 hover:to-pink-600 transition-all"
                  >
                    Зареєструватися
                  </button>
                </form>
              )}
            </div>
          ) : (
            // Authenticated User Content
            <div>
              {/* Tabs */}
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`flex-1 py-4 font-semibold transition-all ${
                    activeTab === 'profile'
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Settings className="w-5 h-5 inline-block mr-2" />
                  Профіль
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`flex-1 py-4 font-semibold transition-all ${
                    activeTab === 'orders'
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Package className="w-5 h-5 inline-block mr-2" />
                  Замовлення ({orders.length})
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'profile' ? (
                  // Profile Tab
                  <div>
                    {!isEditing ? (
                      <div className="space-y-6">
                        <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-pink-50 to-primary-50 rounded-xl">
                          <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                            {user?.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-800">{user?.name}</h3>
                            <p className="text-gray-600">{user?.email}</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                            <Mail className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-600">Email</p>
                              <p className="font-semibold text-gray-800">{user?.email}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                            <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
                            <div>
                              <p className="text-sm text-gray-600">Адреса</p>
                              <p className="font-semibold text-gray-800">
                                {user?.address || 'Не вказана'}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button
                            onClick={() => {
                              setProfileForm({
                                name: user?.name || '',
                                email: user?.email || '',
                                address: user?.address || '',
                              });
                              setIsEditing(true);
                            }}
                            className="flex-1 bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:from-primary-600 hover:to-pink-600 transition-all"
                          >
                            Редагувати
                          </button>
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-6 py-3 border-2 border-red-500 text-red-500 rounded-xl font-bold hover:bg-red-50 transition-all"
                          >
                            <LogOut className="w-5 h-5" />
                            Вийти
                          </button>
                        </div>
                      </div>
                    ) : (
                      // Edit Profile Form
                      <form onSubmit={handleUpdateProfile} className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Ім&apos;я
                          </label>
                          <input
                            type="text"
                            value={profileForm.name}
                            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            value={profileForm.email}
                            onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Адреса
                          </label>
                          <input
                            type="text"
                            value={profileForm.address}
                            onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                        </div>
                        <div className="flex gap-3">
                          <button
                            type="submit"
                            className="flex-1 bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:from-primary-600 hover:to-pink-600 transition-all"
                          >
                            Зберегти
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all"
                          >
                            Скасувати
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                ) : (
                  // Orders Tab
                  <div className="space-y-4">
                    {orders.length === 0 ? (
                      <div className="text-center py-12">
                        <Package className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                        <p className="text-xl font-semibold text-gray-600 mb-2">
                          Замовлень поки немає
                        </p>
                        <p className="text-gray-500">
                          Зробіть своє перше замовлення!
                        </p>
                      </div>
                    ) : (
                      orders.map((order) => (
                        <div
                          key={order.id}
                          className="border border-gray-200 rounded-2xl p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <p className="font-semibold text-gray-800">
                                Замовлення #{order.id.slice(-6)}
                              </p>
                              <p className="text-sm text-gray-600">
                                {new Date(order.createdAt).toLocaleDateString('uk-UA')}
                              </p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                              {getStatusText(order.status)}
                            </span>
                          </div>

                          <div className="space-y-2 mb-3">
                            {order.items.map((item) => (
                              <div key={item.id} className="flex justify-between text-sm">
                                <span className="text-gray-700">
                                  {item.name} × {item.quantity}
                                </span>
                                <span className="font-semibold text-gray-800">
                                  {item.price * item.quantity} ₴
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
                            <span className="text-gray-600">Загалом:</span>
                            <span className="text-xl font-bold text-primary-600">
                              {order.totalAmount} ₴
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
