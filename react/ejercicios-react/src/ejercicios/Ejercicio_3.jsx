import {useState} from "react";

const Ejercicio_3 = () => {
  const [count, setCount] = useState(0);

  const validar = (value) => {
    if (value < 0 ) {
      return 0;
    }
    if (value > 5){
        return 5;
    }

    return value;
  };

  return (
    <div>
      <h1>Ejercicio3</h1>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(validar(count + 1))}>
        Sumar 1
      </button>
      <button onClick={() => setCount(validar(count - 1))}>
        Restar 1
      </button>
      <button onClick={() => setCount(0)}>
        Reiniciar
      </button>
    </div>
  );
};

export default Ejercicio_3;