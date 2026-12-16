// Punto de entrada: renderiza App dentro del div #root de index.html.
// Más adelante acá se va a sumar el Provider de Redux.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter permite que la app cambie de página según la URL */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
