import './App.css';
import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api.js';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  loadTodos();
}, []);

const loadTodos = async () => {
  try {
    setLoading(true);
    const data = await fetchTodos();
    setTodos(data);
    setError(null);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

const handleAdd = async (text) => {
  try {
    const newTodo = await createTodo(text);
    setTodos((prev) => [newTodo, ...prev]);
  } catch (err) {
    setError(err.message);
  }
};

const handleToggle = async (id, completed) => {
  try {
    const updated = await updateTodo(id, { completed });
    setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
  } catch (err) {
    setError(err.message);
  }
};

const handleDelete = async (id) => {
  try {
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t._id !== id));
  } catch (err) {
    setError(err.message);
  }
};

  return (
  <div className="app">
    <h1>Todo App</h1>
    <TodoForm onAdd={handleAdd} />
    {loading && <p>Loading...</p>}
    {error && <p style={{ color: 'red' }}>{error}</p>}
    {!loading && (
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
    )}
  </div>
);
}

export default App;