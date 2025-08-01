import React, { useState, useEffect } from 'react';

const AddTodoForm = ({ onAdd }) => {
    const [text, setText] = useState('');
  
    const handleSubmit = (e) => {
      e.preventDefault();
      if (text.trim()) {
        onAdd(text.trim());
        setText('');
      }
    };
  
    const handleKeyPress = (e) => {
      if (e.key === 'Enter') {
        handleSubmit(e);
      }
    };
  
    return (
      <div className="add-todo-form">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="What needs to be done?"
          className="todo-input"
        />
        <button onClick={handleSubmit} className="add-btn">
          Add Task
        </button>
      </div>
    );
  };

  export default AddTodoForm;