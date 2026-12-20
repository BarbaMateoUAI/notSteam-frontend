// Formulario con React Hook Form y Joi para crear o editar un juego.
import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { joiResolver } from '@hookform/resolvers/joi';
import { useDispatch, useSelector } from 'react-redux';
import { gameSchema, PLATAFORMAS } from '../validations/game.validation.js';
import { genreSchema } from '../validations/genre.validation.js';
import { fetchGenres, createGenre } from '../store/genresSlice.js';
import CheckboxGroup from './CheckboxGroup.jsx';
import styles from './GameForm.module.css';

// Valores con los que arranca el formulario para un juego nuevo.
const valoresVacios = {
  titulo: '',
  descripcion: '',
  generos: [],
  plataformas: [],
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
        generos: game.generos,
        plataformas: game.plataformas,
        precio: game.precio,
        descuento: game.descuento,
        imagen: game.imagen,
        activo: game.activo,
      }
    : valoresVacios;

  // isSubmitting es true mientras onSave está esperando la respuesta del backend.
  // control: lo necesita Controller (ver más abajo).
  // getValues y setValue: leer y cambiar un campo desde el código (los usamos al agregar un género).
  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: joiResolver(gameSchema),
    defaultValues: valoresIniciales,
  });

  // Géneros: la lista sale del estado global (Redux) y se pide al backend al abrir el formulario.
  const dispatch = useDispatch();
  const nombresDeGeneros = useSelector((state) => state.genres.items).map((g) => g.nombre);

  useEffect(() => {
    dispatch(fetchGenres());
  }, [dispatch]);

  // Estado local del cuadro "Agregar género": no es parte de los datos del juego,
  // por eso no lo maneja React Hook Form.
  const [nuevoGenero, setNuevoGenero] = useState('');
  const [errorGenero, setErrorGenero] = useState(null);
  const [agregandoGenero, setAgregandoGenero] = useState(false);

  const handleAgregarGenero = async () => {
    // Validamos el nombre con Joi, con las mismas reglas que el backend.
    const { error, value } = genreSchema.validate({ nombre: nuevoGenero });
    if (error) {
      setErrorGenero(error.details[0].message);
      return;
    }

    setAgregandoGenero(true);
    const resultado = await dispatch(createGenre(value.nombre));
    setAgregandoGenero(false);

    // Por ejemplo: "Ese género ya existe".
    if (resultado.meta.requestStatus === 'rejected') {
      setErrorGenero(resultado.payload);
      return;
    }

    setNuevoGenero('');
    setErrorGenero(null);
    // Dejamos tildado el género recién creado (se suma a los que ya estaban elegidos).
    setValue('generos', [...getValues('generos'), resultado.payload.nombre], {
      shouldValidate: true,
    });
  };

  // Enter en el cuadro de género agrega el género (y no envía todo el formulario).
  const handleTeclaGenero = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAgregarGenero();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSave)} className={styles.form} noValidate>
      <h1>{game ? 'Editar juego' : 'Nuevo juego'}</h1>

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

      {/* Controller conecta un componente propio (CheckboxGroup) con React Hook Form:
          field.value es la lista elegida y field.onChange la actualiza.
          Lo usamos porque con register, si hubiera una sola casilla,
          React Hook Form guardaría true/false en vez de una lista. */}
      <fieldset className={styles.fieldset}>
        <legend>Géneros</legend>

        {nombresDeGeneros.length === 0 && (
          <p className={styles.hint}>Todavía no hay géneros. Agregá el primero.</p>
        )}
        <Controller
          name="generos"
          control={control}
          render={({ field }) => (
            <CheckboxGroup
              opciones={nombresDeGeneros}
              seleccionadas={field.value}
              onChange={field.onChange}
            />
          )}
        />

        <div className={styles.addGenre}>
          <input
            type="text"
            placeholder="Nuevo género"
            value={nuevoGenero}
            onChange={(event) => setNuevoGenero(event.target.value)}
            onKeyDown={handleTeclaGenero}
          />
          <button
            type="button"
            className={styles.addButton}
            onClick={handleAgregarGenero}
            disabled={agregandoGenero}
          >
            {agregandoGenero ? 'Agregando...' : 'Agregar género'}
          </button>
        </div>

        {errorGenero && <span className={styles.error}>{errorGenero}</span>}
        {errors.generos && <span className={styles.error}>{errors.generos.message}</span>}
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend>Plataformas</legend>
        <Controller
          name="plataformas"
          control={control}
          render={({ field }) => (
            <CheckboxGroup
              opciones={PLATAFORMAS}
              seleccionadas={field.value}
              onChange={field.onChange}
            />
          )}
        />
        {errors.plataformas && (
          <span className={styles.error}>{errors.plataformas.message}</span>
        )}
      </fieldset>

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
