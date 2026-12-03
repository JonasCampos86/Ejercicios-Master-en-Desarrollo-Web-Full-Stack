import { useState } from "react";

export default function Ejercicio_5() {
    const [name, setName] = useState("");

    return (
        <>
            <label htmlFor="name" >Nombre</label>
            <input
                id="name"
                placeholder="Escriba su nombre"
                value={name}
                onChange={(event) => setName(event.target.value)}
                
            />
            <p> { name ? `Hola, ${name}` : "Escribe tu nombre"}</p>
        </>
    );
}
