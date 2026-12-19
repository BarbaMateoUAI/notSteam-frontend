// Barra de navegación con links al catálogo, login/registro, dashboard y logout.
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice.js';
import styles from './Navbar.module.css';

// NavLink le pasa a className si el link es el de la página actual (isActive),
// así lo podemos resaltar.
const linkClass = ({ isActive }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link;

function Navbar() {
  const { token, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Cerrar sesión y volver al Home.
  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        notSteam
      </Link>

      <nav className={styles.links}>
        <NavLink to="/" end className={linkClass}>
          Catálogo
        </NavLink>

        {/* Con sesión: Dashboard y Salir. Sin sesión: Iniciar sesión y Registrarse. */}
        {token ? (
          <>
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
            <span className={styles.user}>{user?.nombre}</span>
            <button type="button" className={styles.logout} onClick={handleLogout}>
              Salir
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={linkClass}>
              Iniciar sesión
            </NavLink>
            <NavLink to="/register" className={linkClass}>
              Registrarse
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
