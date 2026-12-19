// Página con el formulario de registro de usuario.
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { joiResolver } from '@hookform/resolvers/joi';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerSchema } from '../validations/auth.validation.js';
import { registerUser, clearAuthError } from '../store/authSlice.js';
import styles from './AuthForm.module.css';

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: joiResolver(registerSchema) });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  // El backend devuelve un token al registrarse, así que el usuario ya queda logueado.
  const onSubmit = async (datos) => {
    const resultado = await dispatch(registerUser(datos));
    if (registerUser.fulfilled.match(resultado)) {
      navigate('/dashboard');
    }
  };

  return (
    <section className={styles.container}>
      <h1>Crear cuenta</h1>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
        <label className={styles.field}>
          Nombre
          <input type="text" {...register('nombre')} />
          {errors.nombre && <span className={styles.error}>{errors.nombre.message}</span>}
        </label>

        <label className={styles.field}>
          Email
          <input type="email" {...register('email')} />
          {errors.email && <span className={styles.error}>{errors.email.message}</span>}
        </label>

        <label className={styles.field}>
          Contraseña
          <input type="password" {...register('password')} />
          {errors.password && <span className={styles.error}>{errors.password.message}</span>}
        </label>

        {/* Error que devolvió el backend, por ejemplo "El email ya está registrado" */}
        {error && <p className={styles.serverError}>{error}</p>}

        <button type="submit" className={styles.button} disabled={status === 'loading'}>
          {status === 'loading' ? 'Creando cuenta...' : 'Crear cuenta'}
        </button>
      </form>

      <p>
        ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
      </p>
    </section>
  );
}

export default Register;
