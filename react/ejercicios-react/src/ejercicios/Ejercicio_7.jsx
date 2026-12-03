import { useState } from "react";

const PALABRAS = [
"Madrid",
"Barcelona",
"Valencia",
"Zaragoza",
"Sevilla",
"Málaga",
"Murcia",
"Palma",
"Las Palmas de Gran Canaria",
"Alicante"
];

export default function Ejercicio_7() {
  const [termino, setTermino] = useState("");

  const resultados = PALABRAS.filter((palabra) =>
    palabra.toLowerCase().includes(termino.trim().toLowerCase())
  );

  return (
    <div>
      <input
        type="search"
        placeholder="Busca un ciudad..."
        value={termino}
        onChange={(e) => setTermino(e.target.value)}
      />

      <ul>
        {resultados.length > 0 ? (
          resultados.map((palabra) => <li key={palabra}>{palabra}</li>)
        ) : (
          <li>No se encontraron  ciudades</li>
        )}
      </ul>
    </div>
  );
}
