import logo from './logo.svg';
import AddTodoForm from './components/AddTodoForm';
import FilterButtons from './components/FilterButtons';
import TodoItem from './components/TodoItem';
import { useEffect, useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error('Error parsing saved todos:', error);
      }
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Add new todo
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos(prev => [...prev, newTodo]);
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  // Edit todo text
  const editTodo = (id, newText) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  // Clear all completed todos
  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  };

  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  // Count active todos
  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedTodosCount = todos.filter(todo => todo.completed).length;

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
            {activeTodosCount} {activeTodosCount === 1 ? 'item' : 'items'} left
          </span>
          {completedTodosCount > 0 && (
            <button onClick={clearCompleted} className="clear-completed-btn">
              Clear Completed ({completedTodosCount})
            </button>
          )}
        </div>

        <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              {filter === 'all' && todos.length === 0 
                ? "No tasks yet. Add one above!"
                : filter === 'active' && activeTodosCount === 0
                ? "No active tasks! Great job!"
                : filter === 'completed' && completedTodosCount === 0
                ? "No completed tasks yet."
                : "No tasks match the current filter."}
            </div>
          ) : (
            filteredTodos.map(todo => (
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
