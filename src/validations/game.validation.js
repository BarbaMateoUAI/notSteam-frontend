// Esquema de Joi para validar el formulario de juegos.
// Son las mismas reglas que valida el backend (modelo Game).
import Joi from 'joi';
import opciones from './joiOptions.js';

export const gameSchema = Joi.object({
  titulo: Joi.string().trim().min(2).max(80).required().label('título'),
  descripcion: Joi.string().trim().min(10).max(500).required().label('descripción'),
  genero: Joi.string().trim().required().label('género'),
  plataforma: Joi.string().trim().required().label('plataforma'),
  // Los inputs devuelven texto ("19.99"); Joi lo convierte a número al validar.
  // .empty('') trata el input vacío como "no completado", así el error es "es obligatorio".
  precio: Joi.number().empty('').min(0).required().label('precio'),
  descuento: Joi.number().empty('').min(0).max(90).required().label('descuento'),
  imagen: Joi.string().trim().uri({ scheme: ['http', 'https'] }).required().label('imagen'),
  activo: Joi.boolean().required().label('activo'),
}).prefs(opciones);
