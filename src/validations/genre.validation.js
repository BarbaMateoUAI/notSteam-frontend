// Esquema de Joi para validar el nombre de un género nuevo (las mismas reglas que el backend).
import Joi from 'joi';
import opciones from './joiOptions.js';

export const genreSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(30).required().label('género'),
}).prefs(opciones);
