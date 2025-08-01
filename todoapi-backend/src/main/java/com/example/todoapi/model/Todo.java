package com.example.todoapi.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "todos")
public class Todo {
    
    @Id
    private String id;
    
    @NotBlank(message = "Text cannot be blank")
    @NotNull(message = "Text cannot be null")
    private String text;
    
    private Boolean completed = false;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    // Custom constructor for creation
    public Todo(String text) {
        this.text = text;
        this.completed = false;
        this.createdAt = LocalDateTime.now();
    }
}