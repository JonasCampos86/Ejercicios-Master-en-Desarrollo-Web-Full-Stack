import { useState } from 'react';

export default function Ejercicio_6 () {
  const [marcado, setMarcado] = useState(false);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={marcado}
          onChange={(e) => setMarcado(e.target.checked)}
        />
        
      </label>

      <p>{marcado ? 'Modo activado' : 'Modo desactivado'}</p>
    </div>
  );
}
