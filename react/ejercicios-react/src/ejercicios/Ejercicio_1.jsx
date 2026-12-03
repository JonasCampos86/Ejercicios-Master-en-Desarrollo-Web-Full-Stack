import ProfileCard from "../components/ejercicio_1/ProfileCard";

const Ejercicio_1 = () => {
  return (
    <div>
        <h1>Ejercicio 1</h1>
            <ProfileCard
                name="Ana"
                profession="Desarrolladora frontend"
                city="Madrid"
            />
            <ProfileCard
                name="Luis"
                profession="Diseñador web"
                city="Valencia"
            />
    </div>
  );
};

export default Ejercicio_1;