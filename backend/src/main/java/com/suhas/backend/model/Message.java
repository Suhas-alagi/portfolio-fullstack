package com.suhas.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Document(collection = "messages")
@Data
public class Message {

    @Id
    private String id;

    private String name;
    private String email;
    private String message;
}