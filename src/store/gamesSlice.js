// Slice de Redux para el estado de los juegos y las operaciones del CRUD.
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios.js';

// Mensaje que mandó el backend o, si no hay, uno genérico.
const mensajeDeError = (error, generico) => error.response?.data?.message || generico;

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
      return rejectWithValue(mensajeDeError(error, 'No se pudieron cargar los juegos'));
    }
  }
);

// GET /api/games/all → todos los juegos, también los inactivos (privado: lleva el token).
export const fetchAllGames = createAsyncThunk(
  'games/fetchAllGames',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/games/all');
      return response.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error, 'No se pudieron cargar los juegos'));
    }
  }
);

// POST /api/games → devuelve el juego creado (con su _id).
export const createGame = createAsyncThunk(
  'games/createGame',
  async (datos, { rejectWithValue }) => {
    try {
      const response = await api.post('/games', datos);
      return response.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error, 'No se pudo crear el juego'));
    }
  }
);

// PUT /api/games/:id → devuelve el juego ya modificado.
export const updateGame = createAsyncThunk(
  'games/updateGame',
  async ({ id, datos }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/games/${id}`, datos);
      return response.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error, 'No se pudo guardar el juego'));
    }
  }
);

const initialState = {
  items: [], // la lista de juegos
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null, // mensaje de error al cargar la lista, si lo hay
};

// Cargar los juegos activos (Home) o todos (Dashboard) cambia el estado de la misma forma.
const cargando = (state) => {
  state.status = 'loading';
  state.error = null;
};
const cargados = (state, action) => {
  state.status = 'succeeded';
  state.items = action.payload;
};
const fallo = (state, action) => {
  state.status = 'failed';
  state.error = action.payload;
};

const gamesSlice = createSlice({
  name: 'games',
  initialState,
  reducers: {},
  // extraReducers responde a las acciones que disparan los thunks.
  extraReducers: (builder) => {
    builder
      .addCase(fetchGames.pending, cargando)
      .addCase(fetchGames.fulfilled, cargados)
      .addCase(fetchGames.rejected, fallo)
      .addCase(fetchAllGames.pending, cargando)
      .addCase(fetchAllGames.fulfilled, cargados)
      .addCase(fetchAllGames.rejected, fallo)
      // El juego nuevo va primero, igual que en el backend (ordenados del más nuevo al más viejo).
      .addCase(createGame.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // Reemplazamos el juego editado por la versión que devolvió el backend.
      .addCase(updateGame.fulfilled, (state, action) => {
        const index = state.items.findIndex((game) => game._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
    // Los errores de crear o editar no se guardan acá: los muestra el formulario.
  },
});

export default gamesSlice.reducer;
