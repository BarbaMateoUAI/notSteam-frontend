// Instancia de Axios configurada con la URL de la API y el token JWT en cada petición.
import axios from 'axios';

// Todas las peticiones salen de esta instancia, así la URL base se define en un solo lugar.
// VITE_API_URL viene del archivo .env (por ejemplo: http://localhost:3000/api).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Interceptor: se ejecuta antes de CADA petición.
// Si hay un token guardado, lo agrega en el header Authorization con el formato "Bearer <token>",
// que es lo que espera el middleware auth del backend. Así no lo repetimos en cada llamada.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
