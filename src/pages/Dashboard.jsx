// Panel privado para administrar el catálogo (crear, editar, dar de baja y eliminar juegos).
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllGames, createGame, updateGame } from '../store/gamesSlice.js';
import GameForm from '../components/GameForm.jsx';
import styles from './Dashboard.module.css';

function Dashboard() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.games);

  // mostrarFormulario: si se ve el formulario (true) o la lista (false).
  // juegoAEditar: el juego que se está editando, o null si es uno nuevo.
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [juegoAEditar, setJuegoAEditar] = useState(null);
  const [errorServidor, setErrorServidor] = useState(null);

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

      {status === 'loading' && <p>Cargando juegos...</p>}
      {status === 'failed' && <p className={styles.error}>{error}</p>}
      {status === 'succeeded' && items.length === 0 && <p>Todavía no hay juegos cargados.</p>}

      {status === 'succeeded' && items.length > 0 && (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Título</th>
              <th>Género</th>
              <th>Plataforma</th>
              <th>Precio</th>
              <th>Descuento</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((game) => (
              <tr key={game._id}>
                <td>{game.titulo}</td>
                <td>{game.genero}</td>
                <td>{game.plataforma}</td>
                <td>${game.precio.toFixed(2)}</td>
                <td>{game.descuento}%</td>
                <td>{game.activo ? 'Activo' : 'Inactivo'}</td>
                <td>
                  <button type="button" className={styles.action} onClick={() => abrirFormulario(game)}>
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default Dashboard;
