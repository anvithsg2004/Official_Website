package com.offical_Website_Backend.offical_Website_Backend.service;

import com.offical_Website_Backend.offical_Website_Backend.entity.ContactMessage;
import com.offical_Website_Backend.offical_Website_Backend.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @Autowired
    private EmailService emailService;

    public ContactMessage processContactMessage(ContactMessage contactMessage) {
        // 1. Save the message to MongoDB. This is a fast operation.
        ContactMessage savedMessage = contactMessageRepository.save(contactMessage);

        // 2. Trigger the asynchronous email sending.
        // The application will not wait for this to complete. The user gets an
        // immediate response, and the email sending happens in the background.
        emailService.sendEmailNotification(savedMessage);

        return savedMessage;
    }
}
