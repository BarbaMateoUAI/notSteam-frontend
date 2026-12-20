// Página pública con el catálogo de juegos activos.
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGames } from '../store/gamesSlice.js';
import GameCard from '../components/GameCard.jsx';
import styles from './Home.module.css';

function Home() {
  const dispatch = useDispatch();
  // useSelector lee una parte del estado global: en este caso, state.games.
  const { items, status, error } = useSelector((state) => state.games);

  // Al entrar a la página, pedimos los juegos al backend una sola vez.
  useEffect(() => {
    dispatch(fetchGames());
  }, [dispatch]);

  return (
    <section>
      <h1>Catálogo</h1>

      {status === 'loading' && <p>Cargando juegos...</p>}
      {status === 'failed' && <p className={styles.error}>{error}</p>}
      {status === 'succeeded' && items.length === 0 && (
        <p>No hay juegos disponibles.</p>
      )}

      {/* Una tarjeta por juego. key ayuda a React a identificar cada elemento de la lista.
          Solo se muestran cuando terminó de cargar: si venimos del Dashboard, items todavía
          tiene la lista anterior (con los inactivos) hasta que llega la respuesta. */}
      {status === 'succeeded' && (
        <div className={styles.grid}>
          {items.map((game) => (
            <GameCard key={game._id} game={game} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
