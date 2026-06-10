import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1>✨ My Todo App</h1>

        <div className="form-section">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />

          <button onClick={addTodo}>➕ Add Task</button>
        </div>

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-msg">
              🚀 No tasks added yet! Start organizing your day.
            </p>
          ) : (
            todos.map((todo) => (
              <div className="todo-card" key={todo.id}>
                <span
                  className={todo.completed ? "completed" : ""}
                  onClick={() => toggleComplete(todo.id)}
                >
                  {todo.text}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  🗑 Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;