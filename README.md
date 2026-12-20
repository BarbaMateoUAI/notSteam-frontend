# notSteam - Frontend

Catálogo público y panel privado de una tienda de videojuegos inspirada en Steam.
Trabajo final de Metodologías y Desarrollo Web (UAI).

- **Deploy:** https://not-steam-frontend.vercel.app
- **API (backend):** https://notsteambackend.vercel.app/api — repositorio `notSteam-backend`

## Funcionalidades

- **Catálogo público** (`/`): muestra los juegos activos con su precio, descuento y precio final.
- **Detalle de un juego** (`/juegos/:id`): foto, géneros, plataformas, precio y descripción.
  El botón "Agregar al carrito" muestra un aviso (la compra está fuera del alcance del proyecto).
- **Registro e inicio de sesión** (`/register`, `/login`): validados con Joi; el token JWT se guarda en `localStorage`.
- **Panel de administración** (`/dashboard`, privado):
  - Listado de todos los juegos (activos e inactivos).
  - Alta y edición con un formulario validado (React Hook Form + Joi).
    Plataformas (Windows, Mac, Linux) y géneros se eligen con casillas de selección múltiple;
    desde el mismo formulario se pueden agregar géneros nuevos.
  - Baja lógica: activar o desactivar un juego (deja de verse en el catálogo).
  - Baja física: eliminar un juego, con un modal para confirmar o cancelar.
- **Ruta protegida:** entrar a `/dashboard` sin sesión redirige a `/login`.
- **Logout:** borra la sesión y redirige al Home.
- Si el token vence o es inválido (el backend responde 401), la sesión se cierra sola.

## Tecnologías

Vite, React, React Router DOM, Redux Toolkit, React Hook Form, Joi, Axios, CSS Modules y Flexbox.

## Instalación local

Requiere Node.js y el backend corriendo (ver repositorio `notSteam-backend`).

```bash
npm install
cp .env.example .env   # y completar VITE_API_URL
npm run dev            # http://localhost:5173
```

### Variables de entorno

| Variable       | Ejemplo                       | Descripción              |
|----------------|-------------------------------|--------------------------|
| `VITE_API_URL` | `http://localhost:3000/api`   | URL base de la API       |

En Vercel se carga en **Settings → Environment Variables**. Como Vite la incluye en el código
al compilar, después de cambiarla hay que hacer un **Redeploy**.

## Scripts

| Comando           | Qué hace                                  |
|-------------------|-------------------------------------------|
| `npm run dev`     | Servidor de desarrollo                    |
| `npm run build`   | Compila la app para producción en `dist/` |
| `npm run preview` | Sirve localmente el build de producción   |

## Estructura

```
src/
├── api/axios.js          Instancia de Axios con la URL de la API e interceptores del token
├── components/           Navbar, GameCard, GameForm, CheckboxGroup y Modal (cada uno con su .module.css)
├── pages/                Home, GameDetail, Login, Register y Dashboard
├── routes/               AppRouter (rutas) y PrivateRoute (protege /dashboard)
├── store/                Store de Redux: authSlice (sesión), gamesSlice (juegos y CRUD) y genresSlice
├── utils/formatPrice.js  Formato de precios y cálculo del descuento
├── validations/          Esquemas de Joi para los formularios
├── App.jsx               Layout: Navbar + rutas
├── main.jsx              Punto de entrada: Provider de Redux y BrowserRouter
└── index.css             Estilos globales
```

`vercel.json` redirige todas las rutas a `index.html`, para que recargar en `/dashboard` o
`/login` no dé 404 (las rutas las resuelve React Router en el navegador).
