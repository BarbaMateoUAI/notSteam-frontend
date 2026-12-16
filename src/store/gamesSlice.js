// Slice de Redux para el estado de los juegos y las operaciones del CRUD.
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios.js';

// Thunk: una acción asíncrona que pide los juegos activos al backend (GET /api/games).
// Redux Toolkit dispara solo tres acciones: pending (empezó), fulfilled (salió bien)
// y rejected (falló).
export const fetchGames = createAsyncThunk(
  'games/fetchGames',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/games');
      return response.data;
    } catch (error) {
      // Si el backend mandó un mensaje lo usamos; si no, uno genérico.
      return rejectWithValue(
        error.response?.data?.message || 'No se pudieron cargar los juegos'
      );
    }
  }
);

const initialState = {
  items: [], // la lista de juegos
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null, // mensaje de error, si lo hay
};

const gamesSlice = createSlice({
  name: 'games',
  initialState,
  reducers: {},
  // extraReducers responde a las acciones que dispara el thunk.
  extraReducers: (builder) => {
    builder
      .addCase(fetchGames.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchGames.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchGames.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default gamesSlice.reducer;
