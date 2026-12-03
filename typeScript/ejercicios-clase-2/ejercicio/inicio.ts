
// Plantilla incompleta a propósito.
// Borra la línea anterior (@ts-nocheck) al empezar para ver los errores de TypeScript.

// ─────────────────────────────────────────────────────────────
// PARTE (a) — Union literal para el estado de una petición
// ─────────────────────────────────────────────────────────────

// TODO: descomenta y completa el tipo con los literales correctos
// type EstadoPeticion = "cargando" | ...
type EstadoPeticion = "cargando" | "exito" | "error" ;
// ─────────────────────────────────────────────────────────────
// PARTE (b) — Función que devuelve un mensaje según el estado
// ─────────────────────────────────────────────────────────────
let estadoActual : EstadoPeticion = "cargando";
estadoActual = "exito" 
// TODO: implementa la función. Firma esperada:
//   function mensajePorEstado(estado: EstadoPeticion): string
// Usa switch o if. Cada caso debe devolver un string distinto.
function mensajePorEstado(estado: EstadoPeticion): string {
  // TODO: añade los casos para "cargando", "exito" y "error"
  switch (estado){
    case "cargando": return "Cargando....";
    case "exito": return "Exito datos cargados";
    case "error": return "Error al cargar los datos";
    
  }
  
}

// ─────────────────────────────────────────────────────────────
// PARTE (c) — Narrowing con typeof
// ─────────────────────────────────────────────────────────────

// TODO: completa el cuerpo de la función:
//   — si `entrada` es string  → devuelve el string en MAYÚSCULAS
//   — si `entrada` es number  → devuelve el número con 2 decimales (como string)
// Pista: usa  if (typeof entrada === "string") { ... } else { ... }
function procesarEntrada(entrada: string | number | boolean ): string {
  if(typeof entrada === "string"){
    return entrada.toUpperCase();
  }else if (typeof entrada === "boolean"){
    if(!entrada){
      return "No"
    }return "Si"
  }else{
    return entrada.toFixed(2);
  }

  
}

// ─────────────────────────────────────────────────────────────
// Pruebas rápidas (no las toques hasta completar las partes)
// ─────────────────────────────────────────────────────────────

console.log(mensajePorEstado("error"));
console.log(mensajePorEstado("exito"));
console.log(procesarEntrada("hola"));
console.log(procesarEntrada(42));
console.log(procesarEntrada(false));

export {};
