import {useState} from "react"

const Formulario = () => {
    const [nombre, setNombre] = useState("")

    const handleChange = (e) => {
        const userName = e.target.value
        setNombre(userName)
    }

    return (
        <div>
            <input type ="text" value={nombre} onChange={handleChange}></input>
            <p>{nombre || "Invitado"}</p>
        </div>
    );
}

export default Formulario