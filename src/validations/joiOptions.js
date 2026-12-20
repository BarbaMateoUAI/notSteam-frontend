// Opciones de Joi compartidas por todos los formularios: mensajes de error en español.

// {#label} es el nombre del campo y {#limit} el número de la regla.
const mensajes = {
  'any.required': 'El campo {#label} es obligatorio',
  'string.empty': 'El campo {#label} es obligatorio',
  'string.base': 'El campo {#label} debe ser un texto',
  'string.min': 'El campo {#label} debe tener al menos {#limit} caracteres',
  'string.max': 'El campo {#label} debe tener como máximo {#limit} caracteres',
  'string.email': 'El campo {#label} debe ser un email válido',
  'string.uri': 'El campo {#label} debe ser una URL válida (http o https)',
  'string.uriCustomScheme': 'El campo {#label} debe ser una URL válida (http o https)',
  'number.base': 'El campo {#label} debe ser un número',
  'number.min': 'El campo {#label} debe ser {#limit} o más',
  'number.max': 'El campo {#label} debe ser {#limit} o menos',
  'any.only': 'El campo {#label} tiene un valor no permitido',
  'array.min': 'Elegí al menos una opción en {#label}',
  'array.unique': 'El campo {#label} tiene valores repetidos',
};

// Los mensajes de arriba y sin comillas alrededor del nombre del campo.
const joiOptions = { messages: mensajes, errors: { wrap: { label: false } } };

export default joiOptions;
