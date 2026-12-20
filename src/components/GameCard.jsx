// Tarjeta que muestra un juego del catálogo (imagen, título, precio y descuento).
// Toda la tarjeta es un link a la página de detalle del juego.
import { Link } from 'react-router-dom';
import { formatPrice, precioConDescuento } from '../utils/formatPrice.js';
import styles from './GameCard.module.css';

// Recibe el juego por props desde el componente padre (Home).
function GameCard({ game }) {
  const { _id, titulo, generos, plataformas, precio, descuento, imagen } = game;
  const precioFinal = precioConDescuento(precio, descuento);

  return (
    <Link to={`/juegos/${_id}`} className={styles.card}>
      <img src={imagen} alt={titulo} className={styles.image} />

      <div className={styles.body}>
        <h2 className={styles.title}>{titulo}</h2>
        {/* join une la lista en un texto: ['RPG', 'Acción'] → "RPG, Acción" */}
        <p className={styles.info}>{generos.join(', ')}</p>
        <p className={styles.info}>{plataformas.join(', ')}</p>

        <div className={styles.prices}>
          {/* Si hay descuento, mostramos el porcentaje y el precio original tachado */}
          {descuento > 0 && (
            <>
              <span className={styles.discount}>-{descuento}%</span>
              <span className={styles.oldPrice}>{formatPrice(precio)}</span>
            </>
          )}
          <span className={styles.price}>{formatPrice(precioFinal)}</span>
        </div>
      </div>
    </Link>
  );
}

export default GameCard;
