// Tarjeta que muestra un juego del catálogo (imagen, título, precio y descuento).
import styles from './GameCard.module.css';

// Convierte un número en texto de precio: 0 se muestra como "Gratis".
const formatPrice = (value) => (value === 0 ? 'Gratis' : `$${value.toFixed(2)}`);

// Recibe el juego por props desde el componente padre (Home).
function GameCard({ game }) {
  const { titulo, genero, plataforma, precio, descuento, imagen } = game;

  // Precio con el descuento aplicado. Ej: 100 con 25% de descuento → 75.
  const precioFinal = precio * (1 - descuento / 100);

  return (
    <article className={styles.card}>
      <img src={imagen} alt={titulo} className={styles.image} />

      <div className={styles.body}>
        <h2 className={styles.title}>{titulo}</h2>
        <p className={styles.info}>
          {genero} · {plataforma}
        </p>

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
    </article>
  );
}

export default GameCard;
