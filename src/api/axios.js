// Instancia de Axios configurada con la URL de la API y el token JWT en cada petición.
import axios from 'axios';

// Todas las peticiones salen de esta instancia, así la URL base se define en un solo lugar.
// VITE_API_URL viene del archivo .env (por ejemplo: http://localhost:3000/api).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// En el paso del login se va a agregar un interceptor que sume el token JWT a cada petición.

export default api;
