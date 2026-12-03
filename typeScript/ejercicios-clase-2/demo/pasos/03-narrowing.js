"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var estadoActual = "cargando";
estadoActual = "exito";
estadoActual = "error";
function mensajePorEstado(estado) {
    switch (estado) {
        case "cargando": return "Cargando datos…";
        case "exito": return "¡Datos cargados correctamente!";
        case "error": return "Ha ocurrido un error. Inténtalo de nuevo.";
    }
}
function formatearValor(valor) {
    if (typeof valor === "string") {
        return valor.toUpperCase();
    }
    else {
        return valor.toFixed(2);
    }
}
console.log("=== Paso 3: Narrowing con typeof ===");
console.log("Estado actual:", estadoActual);
console.log("Mensaje:", mensajePorEstado(estadoActual));
console.log('formatearValor("hola")  →', formatearValor("hola"));
console.log("formatearValor(3.14159) →", formatearValor(3.14159));
