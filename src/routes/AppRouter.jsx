// Definición de todas las rutas de la aplicación con React Router DOM.
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home.jsx';
import GameDetail from '../pages/GameDetail.jsx';
import Login from '../pages/Login.jsx';
import Register from '../pages/Register.jsx';
import Dashboard from '../pages/Dashboard.jsx';
import PrivateRoute from './PrivateRoute.jsx';

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* :id es una parte variable de la URL: /juegos/abc123 → id = 'abc123' */}
      <Route path="/juegos/:id" element={<GameDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      {/* Ruta privada: PrivateRoute decide si muestra el Dashboard o redirige a /login */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      {/* Cualquier otra URL vuelve al Home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
