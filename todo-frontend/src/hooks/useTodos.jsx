import { useState, useEffect } from "react";
import apiService from "../services/api";

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load todos from database on component mount
  useEffect(() => {
    loadTodos();
  }, []);

  //Fetches all todos from the server.
  const loadTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const todosFromDB = await apiService.getTodos();
      setTodos(todosFromDB);
    } catch (err) {
      setError("Failed to load todos");
      console.error("Error loading todos:", err);
    } finally {
      setLoading(false);
    }
  };

  //Creates a new todo with the given text.
  const addTodo = async (text) => {
    if (!text.trim()) return;

    try {
      const newTodo = await apiService.createTodo(text.trim());
      setTodos((prevTodos) => [newTodo, ...prevTodos]);
    } catch (err) {
      setError("Failed to add todo");
      console.error("Error adding todo:", err);
    }
  };


  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    // Optimistic update
    setTodos((prevTodos) =>
      prevTodos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

    try {
      await apiService.updateTodo(id, { ...todo, completed: !todo.completed });
    } catch (err) {
      // Revert optimistic update on error
      setTodos((prevTodos) =>
        prevTodos.map((t) =>
          t.id === id ? { ...t, completed: todo.completed } : t
        )
      );
      setError("Failed to update todo");
      console.error("Error toggling todo:", err);
    }
  };

  //Removes the todo from UI immediately 
  const deleteTodo = async (id) => {
    // Optimistic update
    const todoToDelete = todos.find((t) => t.id === id);
    setTodos((prevTodos) => prevTodos.filter((t) => t.id !== id));

    try {
      await apiService.deleteTodo(id);
    } catch (err) {
      // Revert optimistic update on error
      setTodos((prevTodos) => [...prevTodos, todoToDelete]);
      setError("Failed to delete todo");
      console.error("Error deleting todo:", err);
    }
  };

  // Optimistically updates the todo text.
  const editTodo = async (id, newText) => {
    if (!newText.trim()) return;

    const oldTodo = todos.find((t) => t.id === id);
    if (!oldTodo) return;

    // Optimistic update
    setTodos((prevTodos) =>
      prevTodos.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t))
    );

    try {
      await apiService.updateTodo(id, { ...oldTodo, text: newText.trim() });
    } catch (err) {
      // Revert optimistic update on error
      setTodos((prevTodos) =>
        prevTodos.map((t) => (t.id === id ? { ...t, text: oldTodo.text } : t))
      );
      setError("Failed to update todo");
      console.error("Error editing todo:", err);
    }
  };

  //Removes all completed todos from UI.
  const clearCompleted = async () => {
    const completedTodos = todos.filter((t) => t.completed);

    // Optimistic update
    setTodos((prevTodos) => prevTodos.filter((t) => !t.completed));

    try {
      await apiService.deleteCompletedTodos();
    } catch (err) {
      // Revert optimistic update on error
      setTodos((prevTodos) => [...prevTodos, ...completedTodos]);
      setError("Failed to clear completed todos");
      console.error("Error clearing completed todos:", err);
    }
  };

  // Computed values
  //Separates todos into active and completed.
  const activeTodos = todos.filter((todo) => !todo.completed);
  const completedTodos = todos.filter((todo) => todo.completed);
  const activeCount = activeTodos.length;

  return {
    todos,
    activeTodos,
    completedTodos,
    activeCount,
    loading,
    error,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    loadTodos,
  };
};
