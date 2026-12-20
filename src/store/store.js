// Configuración del store de Redux Toolkit que combina los slices.
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';
import gamesReducer from './gamesSlice.js';
import genresReducer from './genresSlice.js';

// El store es el estado global de la app. Cada clave es una "parte" del estado:
// state.auth lo maneja authSlice, state.games gamesSlice y state.genres genresSlice.
export const store = configureStore({
  reducer: {
    auth: authReducer,
    games: gamesReducer,
    genres: genresReducer,
  },
});
