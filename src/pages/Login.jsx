// Página con el formulario de inicio de sesión.
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { joiResolver } from '@hookform/resolvers/joi';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { loginSchema } from '../validations/auth.validation.js';
import { loginUser, clearAuthError } from '../store/authSlice.js';
import styles from './AuthForm.module.css';

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  // React Hook Form maneja los valores de los inputs; joiResolver los valida con el esquema de Joi.
  // errors tiene un mensaje por cada campo que no cumple las reglas.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: joiResolver(loginSchema) });

  // Al entrar a la página borramos el error de un intento anterior.
  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  // handleSubmit solo llama a esta función si los datos pasaron la validación de Joi.
  const onSubmit = async (datos) => {
    const resultado = await dispatch(loginUser(datos));
    if (loginUser.fulfilled.match(resultado)) {
      navigate('/dashboard');
    }
  };

  return (
    <section className={styles.container}>
      <h1>Iniciar sesión</h1>

      {/* noValidate: las validaciones las hace Joi, no el navegador */}
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
        <label className={styles.field}>
          Email
          {/* register('email') conecta el input con React Hook Form */}
          <input type="email" {...register('email')} />
          {errors.email && <span className={styles.error}>{errors.email.message}</span>}
        </label>

        <label className={styles.field}>
          Contraseña
          <input type="password" {...register('password')} />
          {errors.password && <span className={styles.error}>{errors.password.message}</span>}
        </label>

        {/* Error que devolvió el backend, por ejemplo "Email o contraseña incorrectos" */}
        {error && <p className={styles.serverError}>{error}</p>}

        <button type="submit" className={styles.button} disabled={status === 'loading'}>
          {status === 'loading' ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>

      <p>
        ¿No tenés cuenta? <Link to="/register">Registrate</Link>
      </p>
    </section>
  );
}

export default Login;
