import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchFoodItemsApi } from '../api/foodApi';

export const fetchFood = createAsyncThunk('food/fetch', async (_, { rejectWithValue }) => {
  try { return await fetchFoodItemsApi(); } catch (e) { return rejectWithValue(e.response?.data || { message: 'Fetch failed' }); }
});

const foodSlice = createSlice({
  name: 'food',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchFood.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(fetchFood.fulfilled, (s, a) => { s.loading = false; s.items = Array.isArray(a.payload) ? a.payload : []; })
     .addCase(fetchFood.rejected, (s, a) => { s.loading = false; s.error = a.payload?.message || 'Error'; });
  }
});

export default foodSlice.reducer;
