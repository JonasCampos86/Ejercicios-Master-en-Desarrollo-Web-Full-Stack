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
console.log("=== Paso 2: type Estado (unión de literales) ===");
console.log("Estado actual:", estadoActual);
console.log("Mensaje:", mensajePorEstado(estadoActual));
