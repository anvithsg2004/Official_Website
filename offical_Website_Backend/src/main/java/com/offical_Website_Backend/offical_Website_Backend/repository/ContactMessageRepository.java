package com.offical_Website_Backend.offical_Website_Backend.repository;

import com.offical_Website_Backend.offical_Website_Backend.entity.ContactMessage;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContactMessageRepository extends MongoRepository<ContactMessage, String> {
}
