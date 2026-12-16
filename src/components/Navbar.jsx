// Barra de navegación con links al catálogo, login/registro, dashboard y logout.
import { Link, NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

// NavLink le pasa a className si el link es el de la página actual (isActive),
// así lo podemos resaltar.
const linkClass = ({ isActive }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link;

function Navbar() {
  return (
    <header className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        notSteam
      </Link>

      {/* Más adelante: mostrar Login/Registro o Dashboard/Logout según haya sesión */}
      <nav className={styles.links}>
        <NavLink to="/" end className={linkClass}>
          Catálogo
        </NavLink>
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/login" className={linkClass}>
          Iniciar sesión
        </NavLink>
        <NavLink to="/register" className={linkClass}>
          Registrarse
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
