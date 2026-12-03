let isLoading = false;
let isError   = false;
let isSuccess = false;

isLoading = true;
isError   = true;

type Estado = "cargando" | "exito" | "error";

let estadoActual: Estado = "cargando";
estadoActual = "exito";
estadoActual = "error";

function mensajePorEstado(estado: Estado): string {
  switch (estado) {
    case "cargando": return "Cargando datos…";
    case "exito":    return "¡Datos cargados correctamente!";
    case "error":    return "Ha ocurrido un error. Inténtalo de nuevo.";
  }
}

function formatearValor(valor: string | number): string {
  if (typeof valor === "string") {
    return valor.toUpperCase();
  } else {
    return valor.toFixed(2);
  }
}

type Rol = "admin" | "editor" | "lector";

interface Usuario {
  id: number;
  nombre: string;
  email?: string;
  rol: Rol;
}

const ana: Usuario = {
  id: 1,
  nombre: "Ana López",
  email: "ana@ejemplo.com",
  rol: "admin",
};

const bob: Usuario = {
  id: 2,
  nombre: "Bob Martínez",
  rol: "lector",
};

// @ts-expect-error
const rolInvalido: Rol = "superadmin";

type PropsBase      = { id: number };
type PropsConTitulo = { titulo: string };
type Props          = PropsBase & PropsConTitulo;

const vistaInicio: Props = { id: 10, titulo: "Inicio" };

console.log("=== Clase 2: Uniones, literales y narrowing ===\n");

console.log("Estado actual:", estadoActual);
console.log("Mensaje (cargando):", mensajePorEstado("cargando"));
console.log("Mensaje (exito):   ", mensajePorEstado("exito"));
console.log("Mensaje (error):   ", mensajePorEstado("error"));

console.log("\nNarrowing con typeof:");
console.log('formatearValor("hola")  →', formatearValor("hola"));
console.log("formatearValor(3.14159) →", formatearValor(3.14159));

console.log("\nUsuarios con Rol tipado:");
console.log(`${ana.nombre} — rol: ${ana.rol}`);
console.log(`${bob.nombre} — rol: ${bob.rol}`);

console.log("\nIntersección de props:");
console.log(vistaInicio);

export {};
