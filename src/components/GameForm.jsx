// Formulario con React Hook Form y Joi para crear o editar un juego.
import { useForm } from 'react-hook-form';
import { joiResolver } from '@hookform/resolvers/joi';
import { gameSchema } from '../validations/game.validation.js';
import styles from './GameForm.module.css';

// Valores con los que arranca el formulario para un juego nuevo.
const valoresVacios = {
  titulo: '',
  descripcion: '',
  genero: '',
  plataforma: '',
  precio: '',
  descuento: 0,
  imagen: '',
  activo: true,
};

// Props:
// - game: el juego a editar, o null si es uno nuevo.
// - onSave(datos): la llama con los datos ya validados por Joi.
// - onCancel(): cierra el formulario sin guardar.
// - serverError: mensaje de error que devolvió el backend, si lo hay.
function GameForm({ game, onSave, onCancel, serverError }) {
  // Si estamos editando, el formulario arranca con los datos del juego.
  // Copiamos solo los campos del formulario (no _id, createdAt, etc.),
  // porque el backend rechaza campos que no conoce.
  const valoresIniciales = game
    ? {
        titulo: game.titulo,
        descripcion: game.descripcion,
        genero: game.genero,
        plataforma: game.plataforma,
        precio: game.precio,
        descuento: game.descuento,
        imagen: game.imagen,
        activo: game.activo,
      }
    : valoresVacios;

  // isSubmitting es true mientras onSave está esperando la respuesta del backend.
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: joiResolver(gameSchema),
    defaultValues: valoresIniciales,
  });

  return (
    <form onSubmit={handleSubmit(onSave)} className={styles.form} noValidate>
      <h2>{game ? 'Editar juego' : 'Nuevo juego'}</h2>

      <label className={styles.field}>
        Título
        <input type="text" {...register('titulo')} />
        {errors.titulo && <span className={styles.error}>{errors.titulo.message}</span>}
      </label>

      <label className={styles.field}>
        Descripción
        <textarea rows="4" {...register('descripcion')} />
        {errors.descripcion && (
          <span className={styles.error}>{errors.descripcion.message}</span>
        )}
      </label>

      <label className={styles.field}>
        Género
        <input type="text" {...register('genero')} />
        {errors.genero && <span className={styles.error}>{errors.genero.message}</span>}
      </label>

      <label className={styles.field}>
        Plataforma
        <input type="text" {...register('plataforma')} />
        {errors.plataforma && <span className={styles.error}>{errors.plataforma.message}</span>}
      </label>

      <label className={styles.field}>
        Precio
        <input type="number" step="0.01" {...register('precio')} />
        {errors.precio && <span className={styles.error}>{errors.precio.message}</span>}
      </label>

      <label className={styles.field}>
        Descuento (%)
        <input type="number" {...register('descuento')} />
        {errors.descuento && <span className={styles.error}>{errors.descuento.message}</span>}
      </label>

      <label className={styles.field}>
        URL de la imagen
        <input type="url" {...register('imagen')} />
        {errors.imagen && <span className={styles.error}>{errors.imagen.message}</span>}
      </label>

      {/* En un checkbox, React Hook Form guarda true o false */}
      <label className={styles.checkbox}>
        <input type="checkbox" {...register('activo')} />
        Activo (visible en el catálogo)
      </label>

      {serverError && <p className={styles.serverError}>{serverError}</p>}

      <div className={styles.buttons}>
        <button type="submit" className={styles.save} disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : 'Guardar'}
        </button>
        <button type="button" className={styles.cancel} onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default GameForm;
