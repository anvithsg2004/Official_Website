package com.offical_Website_Backend.offical_Website_Backend.controller;

import com.offical_Website_Backend.offical_Website_Backend.entity.ContactMessage;
import com.offical_Website_Backend.offical_Website_Backend.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ContactController {

    @Autowired
    private ContactService contactService;

    @PostMapping("/contact")
    public ResponseEntity<?> submitContactForm(@RequestBody ContactMessage contactMessage) {
        // Basic validation remains the same
        if (contactMessage.getName() == null || contactMessage.getEmail() == null || contactMessage.getMessage() == null ||
                contactMessage.getName().trim().isEmpty() ||
                contactMessage.getEmail().trim().isEmpty() ||
                contactMessage.getMessage().trim().isEmpty()) {
            return new ResponseEntity<>("Name, Email, and Message fields cannot be empty.", HttpStatus.BAD_REQUEST);
        }

        try {
            // The service method now handles saving and triggering the async email
            ContactMessage savedMessage = contactService.processContactMessage(contactMessage);
            // The response is now sent back to the user immediately, without waiting for the email to be sent.
            return new ResponseEntity<>(savedMessage, HttpStatus.CREATED);
        } catch (Exception e) {
            // This would typically catch database errors or other unexpected issues.
            return new ResponseEntity<>("An error occurred while processing your request.", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("UP");
    }
}
