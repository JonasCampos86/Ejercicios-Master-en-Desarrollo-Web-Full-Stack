let estadoActual = "cargando";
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
const ana = {
    id: 1,
    nombre: "Ana López",
    email: "ana@ejemplo.com",
    rol: "superadmin",
};
const bob = {
    id: 2,
    nombre: "Bob Martínez",
    rol: "lector",
};
console.log("=== Paso 4: type Rol e interface Usuario ===");
console.log("Estado actual:", estadoActual);
console.log("Mensaje:", mensajePorEstado(estadoActual));
console.log('formatearValor("hola")  →', formatearValor("hola"));
console.log("formatearValor(3.14159) →", formatearValor(3.14159));
console.log(`${ana.nombre} — rol: ${ana.rol}`);
console.log(`${bob.nombre} — rol: ${bob.rol}`);
export {};
