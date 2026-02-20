import { configureStore } from '@reduxjs/toolkit';
import productReducer from '../features/products/productSlice';
import cartReducer, { hydrateCart } from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
  },
  devTools: true,
});

const savedCartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
store.dispatch(hydrateCart(savedCartItems));

store.subscribe(() => {
  const { cart, auth } = store.getState();
  const currentCartItems = cart.items;
  localStorage.setItem('cartItems', JSON.stringify(currentCartItems));

  if (auth.user) {
    localStorage.setItem('authUser', JSON.stringify(auth.user));
    return;
  }

  localStorage.removeItem('authUser');
});
