// Slice de Redux para el estado de autenticación (usuario, token, login y logout).
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios.js';

// Guardamos la sesión en localStorage para que no se pierda al recargar la página.
const guardarSesion = ({ token, user }) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

// Mensaje que mandó el backend o, si no hay (por ejemplo, el servidor no responde), uno genérico.
const mensajeDeError = (error) =>
  error.response?.data?.message || 'No se pudo conectar con el servidor';

// POST /api/auth/login → recibe { token, user }
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (datos, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', datos);
      guardarSesion(response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

// POST /api/auth/register → también recibe { token, user }: queda logueado al registrarse.
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (datos, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/register', datos);
      guardarSesion(response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

// Al cargar la app, si había una sesión guardada, arrancamos con ella.
const initialState = {
  token: localStorage.getItem('token'),
  user: JSON.parse(localStorage.getItem('user')),
  status: 'idle', // 'idle' | 'loading' | 'failed'
  error: null,
};

// Login y registro cambian el estado de la misma forma, así que reutilizamos estas funciones.
const pendiente = (state) => {
  state.status = 'loading';
  state.error = null;
};
const exitoso = (state, action) => {
  state.status = 'idle';
  state.token = action.payload.token;
  state.user = action.payload.user;
};
const fallido = (state, action) => {
  state.status = 'failed';
  state.error = action.payload;
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Borra el error del servidor (por ejemplo, al pasar de Login a Register).
    clearAuthError: (state) => {
      state.error = null;
      state.status = 'idle';
    },
    // Cierra la sesión: borra el token y el usuario de Redux y de localStorage.
    // No hace falta avisarle al backend: el JWT no se guarda en el servidor.
    logout: (state) => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      state.token = null;
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, pendiente)
      .addCase(loginUser.fulfilled, exitoso)
      .addCase(loginUser.rejected, fallido)
      .addCase(registerUser.pending, pendiente)
      .addCase(registerUser.fulfilled, exitoso)
      .addCase(registerUser.rejected, fallido);
  },
});

export const { clearAuthError, logout } = authSlice.actions;
export default authSlice.reducer;
