// Configuración del store de Redux Toolkit que combina los slices.
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';
import gamesReducer from './gamesSlice.js';

// El store es el estado global de la app. Cada clave es una "parte" del estado:
// state.auth lo maneja authSlice y state.games lo maneja gamesSlice.
export const store = configureStore({
  reducer: {
    auth: authReducer,
    games: gamesReducer,
  },
});
