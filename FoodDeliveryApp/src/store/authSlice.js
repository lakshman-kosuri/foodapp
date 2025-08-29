import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginApi, registerApi, profileApi } from '../api/authApi';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Login thunk
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await loginApi(email, password);
      if (res?.token) {
        await AsyncStorage.setItem('userToken', res.token);
      }
      return res;
    } catch (e) {
      return rejectWithValue(e.response?.data || { message: 'Login failed' });
    }
  }
);

// Register thunk
export const register = createAsyncThunk(
  'auth/register',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await registerApi(payload);
      if (res?.token) {
        await AsyncStorage.setItem('userToken', res.token);
      }
      return res;
    } catch (e) {
      return rejectWithValue(e.response?.data || { message: 'Register failed' });
    }
  }
);

// Restore session: fetch token and user profile
export const restoreSession = createAsyncThunk(
  'auth/restoreSession',
  async (_, { rejectWithValue }) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) return null;

      // Fetch user profile using stored token
      const profile = await profileApi();
      return {
        token,
        user: profile?.user || null,
      };
    } catch (e) {
      return rejectWithValue({ message: 'Failed to restore session' });
    }
  }
);

// Load profile manually (if needed)
export const loadProfile = createAsyncThunk(
  'auth/loadProfile',
  async (_, { rejectWithValue }) => {
    try {
      return await profileApi();
    } catch (e) {
      return rejectWithValue(e.response?.data || { message: 'Profile load failed' });
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    loading: false,
    error: null,
    isLoggedIn: false,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      AsyncStorage.removeItem('userToken');
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(login.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload?.user || null;
        s.token = a.payload?.token || null;
        s.isLoggedIn = !!a.payload?.token;
      })
      .addCase(login.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload?.message || 'Login failed';
      })

      // Register
      .addCase(register.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(register.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload?.user || null;
        s.token = a.payload?.token || null;
        s.isLoggedIn = !!a.payload?.token;
      })
      .addCase(register.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload?.message || 'Register failed';
      })

      // Profile
      .addCase(loadProfile.fulfilled, (s, a) => {
        s.user = a.payload?.user || s.user;
      })

      // Restore session
      .addCase(restoreSession.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(restoreSession.fulfilled, (s, a) => {
        s.loading = false;
        if (a.payload?.token) {
          s.token = a.payload.token;
          s.user = a.payload?.user || null;
          s.isLoggedIn = true;
        } else {
          s.token = null;
          s.user = null;
          s.isLoggedIn = false;
        }
      })
      .addCase(restoreSession.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload?.message || 'Failed to restore session';
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
