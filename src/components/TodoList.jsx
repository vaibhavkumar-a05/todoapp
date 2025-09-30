import React from "react";
function TodoList({ todos, deleteTodo }) {
  return (
    <ul>
      {todos.map((todo, index) => (
        <li key={index} className="list">
          {todo} <button onClick={() => deleteTodo(index)} className="btn btn-danger">Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList; 