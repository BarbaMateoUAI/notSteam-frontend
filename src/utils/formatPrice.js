// Funciones para mostrar precios. Las usan la tarjeta del catálogo y la página de detalle.

// Convierte un número en texto de precio: 0 se muestra como "Gratis".
export const formatPrice = (value) => (value === 0 ? 'Gratis' : `$${value.toFixed(2)}`);

// Precio con el descuento aplicado. Ej: 100 con 25% de descuento → 75.
export const precioConDescuento = (precio, descuento) => precio * (1 - descuento / 100);
