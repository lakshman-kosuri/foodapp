import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], total: 0 },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload; // {id, name, price, qty, image}
      const found = state.items.find((i) => i.id === item.id);
      if (found) found.qty += item.qty || 1;
      else state.items.push({ ...item, qty: item.qty || 1 });
      state.total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      state.total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    },
    updateQty: (state, action) => {
      const { id, qty } = action.payload;
      const found = state.items.find((i) => i.id === id);
      if (found) found.qty = qty;
      state.total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    },
    clearCart: (state) => { state.items = []; state.total = 0; }
  }
});

export const { addToCart, removeFromCart, updateQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
