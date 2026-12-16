// Componente raíz que arma el layout general y monta el router.
import Navbar from './components/Navbar.jsx';
import AppRouter from './routes/AppRouter.jsx';
import styles from './App.module.css';

function App() {
  return (
    <>
      {/* La Navbar queda fija arriba en todas las páginas */}
      <Navbar />
      {/* Acá se muestra la página que corresponde a la URL actual */}
      <main className={styles.main}>
        <AppRouter />
      </main>
    </>
  );
}

export default App;
