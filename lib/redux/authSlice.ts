import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User, Order } from '@/types';

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  orders: [],
};

// Завантаження даних користувача з localStorage
const loadAuthFromStorage = (): AuthState => {
  if (typeof window === 'undefined') return initialState;
  
  try {
    const savedAuth = localStorage.getItem('yum_auth');
    const savedOrders = localStorage.getItem('yum_orders');
    
    if (savedAuth) {
      const authData = JSON.parse(savedAuth);
      return {
        ...authData,
        orders: savedOrders ? JSON.parse(savedOrders) : [],
      };
    }
  } catch (error) {
    console.error('Error loading auth from localStorage:', error);
  }
  return initialState;
};

// Збереження даних користувача
const saveAuthToStorage = (state: AuthState) => {
  if (typeof window === 'undefined') return;
  
  try {
    const { orders, ...authData } = state;
    localStorage.setItem('yum_auth', JSON.stringify(authData));
    localStorage.setItem('yum_orders', JSON.stringify(orders));
  } catch (error) {
    console.error('Error saving auth to localStorage:', error);
  }
};

const authSlice = createSlice({
  name: 'auth',
  initialState: loadAuthFromStorage(),
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      saveAuthToStorage(state);
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      saveAuthToStorage(state);
    },

    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        saveAuthToStorage(state);
      }
    },

    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
      saveAuthToStorage(state);
    },

    updateOrderStatus: (state, action: PayloadAction<{ orderId: string; status: Order['status'] }>) => {
      const order = state.orders.find(o => o.id === action.payload.orderId);
      if (order) {
        order.status = action.payload.status;
        saveAuthToStorage(state);
      }
    },
  },
});

export const { login, logout, updateUser, addOrder, updateOrderStatus } = authSlice.actions;
export default authSlice.reducer;
