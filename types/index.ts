// Типи для страв та категорій
export interface Dish {
  id: number;
  name: string;
  price: number;
  img: string;
  desc: string;
  category?: string;
  weight?: number;
  ingredients?: string[];
}

export interface CartItem extends Dish {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  address?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  address: string;
  status: 'pending' | 'processing' | 'delivered' | 'cancelled';
  createdAt: string;
  paymentMethod?: 'google_pay' | 'apple_pay' | 'cash_on_delivery';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  orders: Order[];
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
}

export type Category = 'Гриль' | 'Бургери' | 'Піца' | 'Паста' | 'Салати' | 'Десерти' | 'Напої';
