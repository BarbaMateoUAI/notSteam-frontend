// Punto de entrada: renderiza App dentro del div #root de index.html,
// envuelta en el Provider de Redux y el Router.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './store/store.js';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Provider le da acceso al store de Redux a todos los componentes */}
    <Provider store={store}>
      {/* BrowserRouter permite que la app cambie de página según la URL.
          useTransitions={false}: los cambios de página se aplican al instante, junto con
          los cambios de Redux. Así, al hacer logout desde /dashboard, la app va directo al
          Home (si no, PrivateRoute vería primero que no hay token y mandaría a /login). */}
      <BrowserRouter useTransitions={false}>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
