import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

import React, { useState, useEffect } from "react";

const AddTodoForm = ({ onAdd }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <div className="add-todo-form">
      <TextField
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyPress}
        className="todo-input"
        label="What needs to be done?"
        variant="outlined"
      />
      <Button onClick={handleSubmit} className="add-btn" variant="contained" startIcon={<AddCircleOutlineIcon />}>
        Add Task
      </Button>
    </div>
  );
};

export default AddTodoForm;
