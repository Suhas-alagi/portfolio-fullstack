package com.suhas.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.suhas.backend.model.Message;
import com.suhas.backend.repository.MessageRepository;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin("*")
public class MessageController {

    private final MessageRepository repository;

    public MessageController(MessageRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public Message saveMessage(@RequestBody Message message) {

        System.out.println("Message Received: " + message);

        Message savedMessage = repository.save(message);

        System.out.println("Saved Successfully");

        return savedMessage;
    }

    @GetMapping
    public List<Message> getMessages() {
        return repository.findAll();
    }
}