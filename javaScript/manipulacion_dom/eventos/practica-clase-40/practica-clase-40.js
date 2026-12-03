const URL_TODOS =
  "https://jsonplaceholder.typicode.com/todos";

const form = document.getElementById("createTodo")// formulario
const todoUser = document.getElementById("userTodo")// select de usuarios
const todoName = document.getElementById("todoName") // campo del nombre
const todoCompleted = document.getElementById("todoCompleted") // checkbox
const saveTodo = document.getElementById("saveTodo") // botón
const message = document.getElementById("message"); // mensaje


const enviarTarea = async (tarea) => {
  const response = await fetch(URL_TODOS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(tarea),
  });

  if (!response.ok) {
    throw new Error(
      `Error HTTP: ${response.status}`
    );
  }

  const todoCreado =
    await response.json();

  return todoCreado;
};

const URL_USERS =
  "https://jsonplaceholder.typicode.com/users";

const cargarUsuarios = async () => {
  try {
    const response = await fetch(URL_USERS);

    if (!response.ok) {
      throw new Error(
        `Error HTTP: ${response.status}`
      );
    }

    const users = await response.json();

    users.forEach((user) => {
      const option =
        document.createElement("option");

      // 1. Identificador que se enviará
      option.value = user.id;

      // 2. Nombre que verá el usuario
      option.textContent = user.name;

      // 3. Añadir la opción al select
      todoUser.appendChild(option);
    });
  } catch (error) {
    console.log(error.message);
  }
};

cargarUsuarios();

form.addEventListener("submit", async(event) => {
  event.preventDefault();

  const nuevaTarea = {
    userId: Number(todoUser.value),
    title: todoName.value,
    completed: todoCompleted.checked,
  };

  saveTodo.disabled = true;
  saveTodo.textContent = "Enviando...";
  message.textContent = "Enviando tarea...";

  try{
    const todoCreado = 

    await enviarTarea(nuevaTarea);

    console.log(todoCreado);
    form.reset();

    message.textContent =
      `Tarea creada con el identificador ${todoCreado.id}`;

  }catch(error)  {
      console.log(error.message);
      
    message.textContent =
      "No se pudo crear la tarea";
    }
    finally {
      saveTodo.disabled = false;
      saveTodo.textContent = "Guardar";
    };
  }
);