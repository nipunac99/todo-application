import React, { useState, useEffect } from 'react';

import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';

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
        setEditText(todo.text); // Reset the text to original
        setIsEditing(false);   // Exit edit mode
      }
    };
  
    return (
      <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
        <Checkbox
          //type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          //className="todo-checkbox"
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
        
        <Button
          onClick={() => onDelete(todo.id)}
          className="delete-btn"
          color='error'
          variant="outlined"
          startIcon={<DeleteIcon />}
        >
          Delete
        </Button>
      </div>
    );
  };

  export default TodoItem;