import "./App.css";
import State from "./components/State";
import Formulario from "./components/Formulario";

function App() {
  return (
    <div>
      <h1>Formulario de nombre</h1>
      <Formulario />
      {/* <State />  //lo comento para que no se vea el contador y solo se vea el formulario */}
    </div>
  );
}

export default App;
