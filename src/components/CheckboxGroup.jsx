// Grupo de casillas (checkboxes) para elegir varias opciones de una lista.
// Lo usa GameForm para las plataformas y para los géneros.
import styles from './CheckboxGroup.module.css';

// Props:
// - opciones: los textos que se pueden elegir (por ejemplo ['Windows', 'Mac', 'Linux']).
// - seleccionadas: la lista de las que están tildadas.
// - onChange(nuevaLista): se llama con la lista actualizada cada vez que se tilda o destilda.
function CheckboxGroup({ opciones, seleccionadas, onChange }) {
  // Si la opción ya estaba tildada la sacamos de la lista; si no, la agregamos.
  const alternar = (opcion) => {
    if (seleccionadas.includes(opcion)) {
      onChange(seleccionadas.filter((item) => item !== opcion));
    } else {
      onChange([...seleccionadas, opcion]);
    }
  };

  return (
    <div className={styles.group}>
      {opciones.map((opcion) => (
        <label key={opcion} className={styles.option}>
          <input
            type="checkbox"
            checked={seleccionadas.includes(opcion)}
            onChange={() => alternar(opcion)}
          />
          {opcion}
        </label>
      ))}
    </div>
  );
}

export default CheckboxGroup;
