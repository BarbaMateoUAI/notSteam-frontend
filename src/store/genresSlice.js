// Slice de Redux para la lista de géneros (la usa el formulario de juegos).
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios.js';

const mensajeDeError = (error, generico) => error.response?.data?.message || generico;

// GET /api/genres → todos los géneros, ordenados alfabéticamente por el backend.
export const fetchGenres = createAsyncThunk(
  'genres/fetchGenres',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/genres');
      return response.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error, 'No se pudieron cargar los géneros'));
    }
  }
);

// POST /api/genres → devuelve el género creado.
export const createGenre = createAsyncThunk(
  'genres/createGenre',
  async (nombre, { rejectWithValue }) => {
    try {
      const response = await api.post('/genres', { nombre });
      return response.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error, 'No se pudo agregar el género'));
    }
  }
);

const genresSlice = createSlice({
  name: 'genres',
  initialState: {
    items: [], // [{ _id, nombre }, ...]
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      // Agregamos el género nuevo y volvemos a ordenar la lista alfabéticamente.
      // localeCompare compara textos respetando el español (tildes, ñ, mayúsculas).
      .addCase(createGenre.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.items.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      });
    // Los errores no se guardan acá: los muestra el formulario.
  },
});

export default genresSlice.reducer;
