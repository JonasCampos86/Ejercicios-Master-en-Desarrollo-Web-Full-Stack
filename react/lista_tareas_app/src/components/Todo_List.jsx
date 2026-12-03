import { useState, useEffect } from "react";
import TodoItem from "./TodoItem/TodoItem";
import "./TodoItem/TodoItem.css";
   

const Todo_List = () => {
    const[todos, setTodos] = useState([]);

    const [newTodo, setNewTodo] = useState("");

    const handleInputChange = (e) => {
        setNewTodo(e.target.value);
    };

    useEffect(() => {
        const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
        setTodos(savedTodos);
    }, []);

    useEffect(() => {
        document.title = `Mis tareas: ${todos.length}`;
    }, [todos]);

    useEffect(() => {
        const handleEnter = (e) => {
            if (e.key !== "Enter") {
                return
            }
            handleAddTodo();
        }
    
        window.addEventListener("keydown", handleEnter); 
        
        return () => {
            window.removeEventListener("keydown", handleEnter);
        }

    },[todos, newTodo]);

    const handleAddTodo = () => {
        const newTodoItem = {
            text: newTodo,
            completed: false,
        };
        const newTodos = [...todos, newTodoItem];
        setTodos(newTodos);
        addToLocalStorage(newTodos);
        setNewTodo("");
    }

    const addToLocalStorage = (arryTodos) => {
        localStorage.setItem("todos", JSON.stringify(arryTodos));
    }

    return ( 
        <div className="flex flex-col containermx-auto items-center justify-center h-screen">
            <input 
            className= "border border-gray-300 rounded-md p-2 mb-4 w-64"
            type="text" 
            placeholder="Añade la nueva tarea" 
            value={newTodo} 
            onChange={handleInputChange}/>

            <button onClick={handleAddTodo}
            className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
            >Añadir tarea</button>
           <ul className="max-w-md space-y-1 text-body list-disc pl-5 mt-4">
               {todos.map((todo, index) => (
                   <TodoItem key={index} todo={todo} />
               ))}
           </ul>
        </div>
    )
}
export default Todo_List;