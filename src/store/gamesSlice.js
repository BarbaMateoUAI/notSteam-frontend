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

// PATCH /api/games/:id/status → baja lógica: solo cambia activo (true o false).
// El juego sigue en la base, pero deja de aparecer en el catálogo público.
export const toggleGameStatus = createAsyncThunk(
  'games/toggleGameStatus',
  async ({ id, activo }, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/games/${id}/status`, { activo });
      return response.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error, 'No se pudo cambiar el estado del juego'));
    }
  }
);

// DELETE /api/games/:id → baja física: el juego se borra de la base.
// El backend responde { message, id }: devolvemos el id para sacarlo de la lista.
export const deleteGame = createAsyncThunk(
  'games/deleteGame',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/games/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error, 'No se pudo eliminar el juego'));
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

// Reemplaza en la lista el juego que devolvió el backend (lo busca por _id).
const reemplazarJuego = (state, action) => {
  const index = state.items.findIndex((game) => game._id === action.payload._id);
  if (index !== -1) {
    state.items[index] = action.payload;
  }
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
      // Editar y cambiar el estado devuelven el juego actualizado: lo reemplazamos en la lista.
      .addCase(updateGame.fulfilled, reemplazarJuego)
      .addCase(toggleGameStatus.fulfilled, reemplazarJuego)
      // filter crea una lista nueva sin el juego eliminado.
      .addCase(deleteGame.fulfilled, (state, action) => {
        state.items = state.items.filter((game) => game._id !== action.payload);
      });
    // Los errores de crear, editar, cambiar estado o eliminar no se guardan acá:
    // los muestra el Dashboard.
  },
});

export default gamesSlice.reducer;
