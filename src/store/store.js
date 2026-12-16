// Configuración del store de Redux Toolkit que combina los slices.
import { configureStore } from '@reduxjs/toolkit';
import gamesReducer from './gamesSlice.js';

// El store es el estado global de la app. Cada clave es una "parte" del estado:
// state.games lo maneja gamesSlice. En el paso del login se suma auth.
export const store = configureStore({
  reducer: {
    games: gamesReducer,
  },
});
