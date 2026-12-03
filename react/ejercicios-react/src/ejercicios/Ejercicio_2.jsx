import {useState} from "react";


const Ejercicio_2 = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Ejercicio 2</h1>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Sumar 1
      </button>
    </div>
  );
};

export default Ejercicio_2;