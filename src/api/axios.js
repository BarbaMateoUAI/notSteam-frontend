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

// Interceptor de respuestas: se ejecuta cuando vuelve CADA respuesta.
// Si el backend responde 401 (token vencido o inválido) a un pedido privado,
// borramos la sesión y mandamos al usuario a iniciar sesión de nuevo.
// Los pedidos de /auth quedan afuera: ahí un 401 significa "contraseña incorrecta"
// y el error lo tiene que mostrar el formulario de login.
api.interceptors.response.use(
  (response) => response, // si salió bien, la respuesta sigue igual
  (error) => {
    const esPedidoDeAuth = error.config?.url?.startsWith('/auth');
    if (error.response?.status === 401 && !esPedidoDeAuth) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Recargamos la app en /login: Redux arranca de nuevo leyendo localStorage (ya vacío).
      window.location.href = '/login';
    }
    return Promise.reject(error); // el error sigue llegando al thunk que hizo el pedido
  }
);

export default api;
