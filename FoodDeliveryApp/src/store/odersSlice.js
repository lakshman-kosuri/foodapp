// src/store/ordersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getOrdersApi } from '../api/orderApi';

// Async thunk to fetch orders
export const fetchOrders = createAsyncThunk(
  'orders/fetch',
  async (userId, { rejectWithValue }) => {
    try {
      const res = await getOrdersApi(userId);
      if (res?.status === 'success') return res.orders;
      return rejectWithValue({ message: 'Failed to fetch orders' });
    } catch (e) {
      return rejectWithValue(e.response?.data || { message: 'Fetch failed' });
    }
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { orders: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchOrders.fulfilled, (s, a) => { s.loading = false; s.orders = a.payload || []; })
      .addCase(fetchOrders.rejected, (s, a) => { s.loading = false; s.error = a.payload?.message || 'Error'; });
  },
});

export default ordersSlice.reducer;
