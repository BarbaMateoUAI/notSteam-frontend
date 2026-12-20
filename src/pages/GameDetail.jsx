// Página pública con todos los datos de un juego (se llega haciendo clic en una tarjeta).
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios.js';
import Modal from '../components/Modal.jsx';
import { formatPrice, precioConDescuento } from '../utils/formatPrice.js';
import styles from './GameDetail.module.css';

function GameDetail() {
  // useParams lee la parte variable de la URL: en /juegos/:id nos da el id.
  const { id } = useParams();

  // Estado local: este juego solo lo usa esta página, no hace falta guardarlo en Redux.
  const [game, setGame] = useState(null);
  const [error, setError] = useState(null);
  const [mostrarAviso, setMostrarAviso] = useState(false);

  // Pedimos el juego al backend cada vez que cambia el id de la URL.
  useEffect(() => {
    const cargarJuego = async () => {
      setGame(null);
      setError(null);
      try {
        const response = await api.get(`/games/${id}`);
        setGame(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'No se pudo cargar el juego');
      }
    };
    cargarJuego();
  }, [id]);

  if (error) {
    return (
      <section>
        <p className={styles.error}>{error}</p>
        <Link to="/">Volver al catálogo</Link>
      </section>
    );
  }

  if (!game) {
    return <p>Cargando juego...</p>;
  }

  const precioFinal = precioConDescuento(game.precio, game.descuento);

  return (
    <section>
      <Link to="/">← Volver al catálogo</Link>

      <h1>{game.titulo}</h1>

      {/* Imagen a la izquierda y la información a la derecha (abajo en el celular) */}
      <div className={styles.layout}>
        <img src={game.imagen} alt={game.titulo} className={styles.image} />

        <div className={styles.info}>
          <p>
            <strong>Géneros:</strong> {game.generos.join(', ')}
          </p>
          <p>
            <strong>Plataformas:</strong> {game.plataformas.join(', ')}
          </p>

          <div className={styles.buyBox}>
            <div className={styles.prices}>
              {game.descuento > 0 && (
                <>
                  <span className={styles.discount}>-{game.descuento}%</span>
                  <span className={styles.oldPrice}>{formatPrice(game.precio)}</span>
                </>
              )}
              <span className={styles.price}>{formatPrice(precioFinal)}</span>
            </div>
            <button type="button" className={styles.cartButton} onClick={() => setMostrarAviso(true)}>
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>

      <h2>Descripción</h2>
      <p className={styles.description}>{game.descripcion}</p>

      {/* Aviso: la compra está fuera del alcance del proyecto. Solo tiene el botón Aceptar. */}
      {mostrarAviso && (
        <Modal
          titulo="Agregar al carrito"
          mensaje="La función de compra no es parte del alcance del proyecto. Lo sentimos."
          textoConfirmar="Aceptar"
          onConfirm={() => setMostrarAviso(false)}
        />
      )}
    </section>
  );
}

export default GameDetail;
