// Esquemas de Joi para validar los formularios de login y registro.
// Son las mismas reglas que valida el backend, así el usuario ve los errores antes de enviar.
import Joi from 'joi';
import opciones from './joiOptions.js';

// En el navegador Joi no trae la lista de dominios (.com, .ar...), por eso tlds: false.
const email = Joi.string().trim().email({ tlds: false }).required().label('email');

export const loginSchema = Joi.object({
  email,
  password: Joi.string().required().label('contraseña'),
}).prefs(opciones);

export const registerSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(50).required().label('nombre'),
  email,
  password: Joi.string().min(6).max(50).required().label('contraseña'),
}).prefs(opciones);
