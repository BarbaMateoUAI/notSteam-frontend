// Modal reutilizable para confirmar o cancelar acciones, como eliminar un juego.
import styles from './Modal.module.css';

// Props:
// - titulo y mensaje: el texto que se muestra.
// - onConfirm(): se llama al tocar "Confirmar".
// - onCancel(): se llama al tocar "Cancelar".
// - procesando: true mientras se espera al backend (deshabilita los botones).
// El componente que lo usa decide cuándo mostrarlo: si no lo renderiza, no se ve.
function Modal({ titulo, mensaje, onConfirm, onCancel, procesando }) {
  return (
    // overlay: fondo oscuro que tapa toda la página, para que no se pueda tocar otra cosa.
    <div className={styles.overlay}>
      <div className={styles.modal} role="dialog" aria-modal="true">
        <h2>{titulo}</h2>
        <p>{mensaje}</p>

        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.cancel}
            onClick={onCancel}
            disabled={procesando}
          >
            Cancelar
          </button>
          <button
            type="button"
            className={styles.confirm}
            onClick={onConfirm}
            disabled={procesando}
          >
            {procesando ? 'Procesando...' : 'Confirmar'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
