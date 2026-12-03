import { useState, useEffect } from 'react';

export default function Ejercicio_10() {
  // 1. Inicializamos el estado leyendo de localStorage (si existe) o empezando en 0
  const [cuenta, setCuenta] = useState(() => {
    const guardado = localStorage.getItem('mi_contador');
    return guardado !== null ? Number(guardado) : 0;
  });

  // 2. Cada vez que "cuenta" cambie, actualizamos localStorage
  useEffect(() => {
    localStorage.setItem('mi_contador', cuenta);
  }, [cuenta]);

  // Funciones para manejar los botones
  const sumar = () => setCuenta((prev) => prev + 1);
  const reiniciar = () => setCuenta(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Contador: {cuenta}</h1>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={reiniciar}>Reiniciar</button>
        <button onClick={sumar}>+1</button>
      </div>
    </div>
  );
}


