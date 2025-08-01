import React, { useState, useEffect } from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
    const [isEditing, setIsEditing] = useState (false);
    const [editText, setEditText] = useState(todo.text);
  
    const handleEdit = () => {
      if (editText.trim()) {
        onEdit(todo.id, editText.trim());
        setIsEditing(false);
      }
    };
  
    const handleKeyPress = (e) => {
      if (e.key === 'Enter') {
        handleEdit();
      } else if (e.key === 'Escape') {
        setEditText(todo.text);
        setIsEditing(false);
      }
    };
  
    return (
      <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={handleKeyPress}
            className="edit-input"
            autoFocus
          />
        ) : (
          <span
            className={`todo-text ${todo.completed ? 'completed-text' : ''}`}
            onDoubleClick={() => setIsEditing(true)}
          >
            {todo.text}
          </span>
        )}
        
        <button
          onClick={() => onDelete(todo.id)}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    );
  };

  export default TodoItem;