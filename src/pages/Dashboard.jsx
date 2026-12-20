// Panel privado para administrar el catálogo (crear, editar, dar de baja y eliminar juegos).
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAllGames,
  createGame,
  updateGame,
  toggleGameStatus,
  deleteGame,
} from '../store/gamesSlice.js';
import GameForm from '../components/GameForm.jsx';
import Modal from '../components/Modal.jsx';
import styles from './Dashboard.module.css';

function Dashboard() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.games);

  // mostrarFormulario: si se ve el formulario (true) o la lista (false).
  // juegoAEditar: el juego que se está editando, o null si es uno nuevo.
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [juegoAEditar, setJuegoAEditar] = useState(null);
  const [errorServidor, setErrorServidor] = useState(null);

  // juegoAEliminar: el juego que se quiere borrar. Si no es null, se muestra el Modal.
  const [juegoAEliminar, setJuegoAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  // Error al cambiar el estado o eliminar (se muestra arriba de la tabla).
  const [errorAccion, setErrorAccion] = useState(null);

  // Al entrar al panel pedimos TODOS los juegos (también los inactivos).
  useEffect(() => {
    dispatch(fetchAllGames());
  }, [dispatch]);

  const abrirFormulario = (game) => {
    setJuegoAEditar(game); // null = juego nuevo
    setErrorServidor(null);
    setMostrarFormulario(true);
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setJuegoAEditar(null);
  };

  // GameForm llama a esta función con los datos ya validados por Joi.
  const handleSave = async (datos) => {
    const accion = juegoAEditar
      ? updateGame({ id: juegoAEditar._id, datos })
      : createGame(datos);

    const resultado = await dispatch(accion);

    // Si el backend respondió con error, lo mostramos en el formulario y no lo cerramos.
    if (resultado.meta.requestStatus === 'rejected') {
      setErrorServidor(resultado.payload);
      return;
    }
    cerrarFormulario();
  };

  // Baja lógica: si está activo lo desactivamos, y al revés.
  const handleToggleStatus = async (game) => {
    setErrorAccion(null);
    const resultado = await dispatch(toggleGameStatus({ id: game._id, activo: !game.activo }));
    if (resultado.meta.requestStatus === 'rejected') {
      setErrorAccion(resultado.payload);
    }
  };

  // Baja física: solo se ejecuta cuando el usuario confirma en el Modal.
  const handleConfirmDelete = async () => {
    setEliminando(true);
    setErrorAccion(null);
    const resultado = await dispatch(deleteGame(juegoAEliminar._id));
    if (resultado.meta.requestStatus === 'rejected') {
      setErrorAccion(resultado.payload);
    }
    setEliminando(false);
    setJuegoAEliminar(null); // cerramos el Modal
  };

  // Mientras se crea o edita un juego, el formulario ocupa el lugar de la lista.
  if (mostrarFormulario) {
    return (
      <GameForm
        game={juegoAEditar}
        onSave={handleSave}
        onCancel={cerrarFormulario}
        serverError={errorServidor}
      />
    );
  }

  return (
    <section>
      <div className={styles.header}>
        <h1>Panel de administración</h1>
        <button type="button" className={styles.newButton} onClick={() => abrirFormulario(null)}>
          Nuevo juego
        </button>
      </div>

      {errorAccion && <p className={styles.error}>{errorAccion}</p>}

      {status === 'loading' && <p>Cargando juegos...</p>}
      {status === 'failed' && <p className={styles.error}>{error}</p>}
      {status === 'succeeded' && items.length === 0 && <p>Todavía no hay juegos cargados.</p>}

      {status === 'succeeded' && items.length > 0 && (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Título</th>
                <th>Géneros</th>
                <th>Plataformas</th>
                <th>Precio</th>
                <th>Descuento</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((game) => (
                <tr key={game._id} className={game.activo ? '' : styles.inactive}>
                  <td>{game.titulo}</td>
                  {/* join une la lista en un texto: ['RPG', 'Acción'] → "RPG, Acción" */}
                  <td>{game.generos.join(', ')}</td>
                  <td>{game.plataformas.join(', ')}</td>
                  <td>${game.precio.toFixed(2)}</td>
                  <td>{game.descuento}%</td>
                  <td>{game.activo ? 'Activo' : 'Inactivo'}</td>
                  <td>
                    <div className={styles.actions}>
                      <button type="button" className={styles.action} onClick={() => abrirFormulario(game)}>
                        Editar
                      </button>
                      <button type="button" className={styles.action} onClick={() => handleToggleStatus(game)}>
                        {game.activo ? 'Dar de baja' : 'Activar'}
                      </button>
                      <button type="button" className={styles.delete} onClick={() => setJuegoAEliminar(game)}>
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* El Modal solo se muestra si hay un juego elegido para eliminar */}
      {juegoAEliminar && (
        <Modal
          titulo="Eliminar juego"
          mensaje={`¿Seguro que querés eliminar "${juegoAEliminar.titulo}"? Esta acción no se puede deshacer.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setJuegoAEliminar(null)}
          peligroso
          procesando={eliminando}
        />
      )}
    </section>
  );
}

export default Dashboard;
