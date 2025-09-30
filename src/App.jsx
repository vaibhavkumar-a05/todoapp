import React, { useState } from "react";
import TodoInput from "./components/todoInput";
import TodoList from "./components/TodoList";
import "./css/style.css";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    if (text.trim() !== "") {
      setTodos([...todos, text]);
    }
  };

  const deleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  return (
    <div className="container">
      <h1 className="btn btn-success">Todo App</h1>
      <br /><br />
      <TodoInput addTodo={addTodo} />
      <br />
      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;
