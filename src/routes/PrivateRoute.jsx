// Protege las rutas privadas: si no hay sesión, redirige a /login.
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

// children es la página que queremos proteger (por ejemplo, <Dashboard />).
function PrivateRoute({ children }) {
  const token = useSelector((state) => state.auth.token);

  // Sin token no hay sesión: lo mandamos a iniciar sesión.
  // replace evita que /dashboard quede en el historial (así "atrás" no vuelve a rebotar).
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PrivateRoute;
