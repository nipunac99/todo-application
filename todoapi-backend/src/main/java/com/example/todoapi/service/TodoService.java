package com.example.todoapi.service;

import com.example.todoapi.model.Todo;
import com.example.todoapi.repository.TodoRepository;
import com.example.todoapi.exception.ResourceNotFoundException; // This import should now work
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TodoService {

    private final TodoRepository todoRepository;

    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    public List<Todo> getTodosByCompletionStatus(Boolean completed) {
        return todoRepository.findByCompleted(completed);
    }

    public Optional<Todo> getTodoById(String id) {
        return todoRepository.findById(id);
    }

    public Todo createTodo(Todo todo) {
        todo.setCompleted(false);
        todo.setCreatedAt(LocalDateTime.now());
        return todoRepository.save(todo);
    }

    public Todo updateTodo(String id, Todo todoDetails) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));

        if (todoDetails.getText() != null) {
            todo.setText(todoDetails.getText());
        }
        if (todoDetails.getCompleted() != null) {
            todo.setCompleted(todoDetails.getCompleted());
        }

        return todoRepository.save(todo);
    }

    public void deleteTodo(String id) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));
        todoRepository.delete(todo);
    }

    /**
     * Delete all completed todo items
     * 
     * @return number of todos that were deleted
     */
    public long clearCompletedTodos() {
        // Get count before deletion for response
        long completedCount = todoRepository.countByCompleted(true);

        // Delete all completed todos
        todoRepository.deleteByCompleted(true);

        return completedCount;
    }

    /**
     * Get count of completed todos
     */
    public long getCompletedTodoCount() {
        return todoRepository.countByCompleted(true);
    }

    /**
     * Get count of pending (not completed) todos
     */
    public long getPendingTodoCount() {
        return todoRepository.countByCompleted(false);
    }

}