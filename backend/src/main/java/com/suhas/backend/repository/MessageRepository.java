package com.suhas.backend.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.suhas.backend.model.Message;

public interface MessageRepository extends MongoRepository<Message, String> {
}