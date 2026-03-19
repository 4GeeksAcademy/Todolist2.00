import React, { useState, useEffect } from "react";

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const username = "alejandrovir";
  const API_URL = "https://playground.4geeks.com/todo";


  const createUser = async () => {
    try {
      await fetch(`${API_URL}/users/${username}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

  
  const getTodos = async () => {
    try {
      const response = await fetch(`${API_URL}/users/${username}`);

      if (!response.ok) {
        await createUser();
        return;
      }

      const data = await response.json();
      setTodos(data.todos);
    } catch (error) {
      console.log(error);
    }
  };

  
  const addTask = async (e) => {
    if (e.key === "Enter" && input.trim() !== "") {
      try {
        await fetch(`${API_URL}/todos/${username}`, {
          method: "POST",
          body: JSON.stringify({
            label: input,
            done: false,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        });

        setInput("");
        getTodos();
      } catch (error) {
        console.log(error);
      }
    }
  };

 
  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/todos/${id}`, {
        method: "DELETE",
      });

      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

  
  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>TODO LIST</h1>

      <input
        type="text"
        placeholder="Añadir tarea"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={addTask}
        style={{ padding: "10px", width: "250px" }}
      />

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.length === 0 ? (
          <p>No hay tareas</p>
        ) : (
          todos.map((task) => (
            <li key={task.id} style={{ marginTop: "10px" }}>
              {task.label}
              <button
                onClick={() => deleteTask(task.id)}
                style={{ marginLeft: "10px" }}
              >
                ❌
              </button>
            </li>
          ))
        )}
      </ul>

      <p>{todos.length} tareas</p>
    </div>
  );
};

export default Home;