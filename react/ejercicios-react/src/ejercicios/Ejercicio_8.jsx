import { useState } from "react";

function Ejercicio_8() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Estudiar React", done: false },
    { id: 2, texto: "Hacer la compra", done: true },
    { id: 3, texto: "Encontrar curro", done: false },
  ]);

  const alternarTarea = (id) => {
    setTareas((prevTareas) =>
      prevTareas.map((tarea) =>
        tarea.id === id ? { ...tarea, done: !tarea.done } : tarea
      )
    );
  };

  return (
    <ul>
      {tareas.map((tarea) => (
        <li key={tarea.id}>
          <button onClick={() => alternarTarea(tarea.id)}>
            Cambiar estado
          </button>
          <span>   {tarea.texto} --- {tarea.done ? "Completada" : "Pendiente"}</span>
        </li>
      ))}
    </ul>
  );
}

export default Ejercicio_8