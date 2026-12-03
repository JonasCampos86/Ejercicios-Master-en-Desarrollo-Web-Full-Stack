

const tareas = [
  { id: 1, title: "Leer documentación", done: true },
  { id: 2, title: "Practicar con map()", done: false },
  { id: 3, title: "Subir el proyecto", done: true }
];

const Ejercicio_4 = () => {
  return (
    <ul>
      {tareas.map((tarea) => (
        <li key={tarea.id}>
            {tarea.title}
            {tarea.done ? " -- Completada": " -- Pendiente"}
        
        </li>
        
      ))}
    </ul>
  );
}

export default Ejercicio_4

