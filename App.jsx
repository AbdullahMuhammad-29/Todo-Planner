import React, { useState } from "react";
import TodoList from "./components/TodoList";
import AddTodo from "./components/AddTodo";
import "./globals.css";

export default function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text, dueDate) => {
    const newTodo = {
      id: Date.now(),
      text,
      dueDate: new Date(dueDate),
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleComplete = (id) =>
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );

  const editTodo = (id, newText) =>
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );

  const deleteTodo = (id) => setTodos(todos.filter((todo) => todo.id !== id));

  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const grouped = {
    Today: todos.filter((t) => sameDay(t.dueDate, today)),
    Tomorrow: todos.filter((t) => sameDay(t.dueDate, tomorrow)),
    Upcoming: todos.filter((t) => t.dueDate > tomorrow),
    Past: todos.filter((t) => t.dueDate < today),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 p-6 sm:p-10 text-white flex justify-center items-start">
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/20">
        <h1 className="text-4xl font-extrabold text-center mb-8 drop-shadow-md tracking-wide">
          Todo Planner
        </h1>
        <AddTodo addTodo={addTodo} />
        {Object.entries(grouped).map(([title, items]) =>
          items.length > 0 ? (
            <TodoList
              key={title}
              title={title}
              todos={items}
              toggleComplete={toggleComplete}
              editTodo={editTodo}
              deleteTodo={deleteTodo}
            />
          ) : null
        )}
      </div>
    </div>
  );
}

function sameDay(a, b) {
  return (
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()
  );
}
