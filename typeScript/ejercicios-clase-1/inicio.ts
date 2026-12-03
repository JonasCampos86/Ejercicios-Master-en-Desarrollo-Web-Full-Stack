// Esta plantilla está incompleta a propósito.
// `@ts-nocheck` evita que los errores incompletos rompan el build del curso.
// Cuando empieces a resolver, BORRA esta línea para que el editor
// (y `npx tsc --noEmit`) te muestre los errores que debes corregir.

// ============================================================
// Ejercicio Clase 1 — interface Producto
// ============================================================

// TODO (paso 1): Define aquí la interface Producto.
// Campos requeridos: id (number), nombre (string), precio (number), disponible (boolean)
// Campo opcional:    descripcion (string) — recuerda el `?`
interface Producto {
  // TODO: completa los
  id: number;
  nombre: string;
  precio: number;
  disponible: boolean;
  descripcion?: string;
  stock?: number
}

// El siguiente objeto tiene 2 errores sembrados a propósito.
// TODO (paso 2): Una vez que borres `@ts-nocheck` de arriba y completes la interface,
// TypeScript te señalará los 2 errores. Identifícalos y corrígelos.
const teclado: Producto = {
  id: 1,
  nombre: "Teclado mecánico",
  precio: 149.99, // ERROR 1: mira el tipo de este valor, ¿es el correcto?
  disponible: true, // ERROR 2: revisa bien el nombre de esta propiedad
  descripcion: "Teclado con switches Cherry MX",
};

// TODO (paso 3): Añade un segundo producto SIN descripcion (el campo es opcional).
const raton: Producto = {
  id: 2,
  nombre: "Ratón inalámbrico",
  disponible: true,
  precio: 40,
};

const pantalla :Producto={
  id:3,
  nombre: "Pantalla gaming",
  disponible: true,
  precio:250.99,
  descripcion: "Pantalla de 17´2 pulgadas",
  stock: 3,
}

// TODO (paso 4): Añade console.log para mostrar los productos y ejecuta con:
//   npx tsx clase-1-interface/ejercicio/inicio.ts

console.log(teclado);
console.log(raton);
console.log(pantalla);
console.log(raton.stock);

export {}; // Convierte este archivo en módulo ES; aísla su alcance del resto del proyecto
