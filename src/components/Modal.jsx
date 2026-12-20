// Modal reutilizable: para confirmar o cancelar una acción (como eliminar un juego)
// o para mostrar un aviso con un solo botón (como "Agregar al carrito").
import styles from './Modal.module.css';

// Props:
// - titulo y mensaje: el texto que se muestra.
// - onConfirm(): se llama al tocar el botón principal.
// - textoConfirmar: el texto del botón principal (por defecto "Confirmar").
// - onCancel(): se llama al tocar "Cancelar". Si no se pasa, el botón Cancelar no aparece.
// - peligroso: true pinta el botón principal de rojo (acciones que no se pueden deshacer).
// - procesando: true mientras se espera al backend (deshabilita los botones).
// El componente que lo usa decide cuándo mostrarlo: si no lo renderiza, no se ve.
function Modal({
  titulo,
  mensaje,
  onConfirm,
  textoConfirmar = 'Confirmar',
  onCancel,
  peligroso = false,
  procesando = false,
}) {
  return (
    // overlay: fondo oscuro que tapa toda la página, para que no se pueda tocar otra cosa.
    <div className={styles.overlay}>
      <div className={styles.modal} role="dialog" aria-modal="true">
        <h2>{titulo}</h2>
        <p>{mensaje}</p>

        <div className={styles.buttons}>
          {onCancel && (
            <button
              type="button"
              className={styles.cancel}
              onClick={onCancel}
              disabled={procesando}
            >
              Cancelar
            </button>
          )}
          <button
            type="button"
            className={peligroso ? styles.danger : styles.confirm}
            onClick={onConfirm}
            disabled={procesando}
          >
            {procesando ? 'Procesando...' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
