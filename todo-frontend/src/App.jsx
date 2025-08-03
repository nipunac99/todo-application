import logo from "./logo.svg";
import AddTodoForm from "./components/AddTodoForm";
import FilterButtons from "./components/FilterButtons";
import TodoItem from "./components/TodoItem";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";

import { useEffect, useState } from "react";
import { useTodos } from "./hooks/useTodos";

const FILTER_TYPES = {
  ALL: "all",
  ACTIVE: "active",
  COMPLETED: "completed",
};

function App() {
  const [filter, setFilter] = useState(FILTER_TYPES.ALL);

  const {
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
  } = useTodos();

  // Filter todos based on current filter
  const getFilteredTodos = () => {
    switch (filter) {
      case FILTER_TYPES.ACTIVE:
        return activeTodos;
      case FILTER_TYPES.COMPLETED:
        return completedTodos;
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();

  const handleRetry = () => {
    loadTodos();
  };

  // Count active todos
  const activeTodosCount = todos.filter((todo) => !todo.completed).length;
  const completedTodosCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="todo-app">
      <header className="app-header">
        <h1>To-Do List</h1>
        <p className="subtitle">Stay organized and get things done!</p>
      </header>

      <div className="todo-container">
        <AddTodoForm onAdd={addTodo} />

        <div className="todo-stats">
          <span className="item-count">
            {activeTodosCount} {activeTodosCount === 1 ? "item" : "items"} left
          </span>
          {completedTodosCount > 0 && (
            <Button
              onClick={clearCompleted}
              className="clear-completed-btn"
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
            >
              Clear Completed ({completedTodosCount})
            </Button>
          )}
        </div>

        <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              {filter === "all" && todos.length === 0
                ? "No tasks yet. Add one above!"
                : filter === "active" && activeTodosCount === 0
                ? "No active tasks! Great job!"
                : filter === "completed" && completedTodosCount === 0
                ? "No completed tasks yet."
                : "No tasks match the current filter."}
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
