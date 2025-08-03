package com.offical_Website_Backend.offical_Website_Backend.service;

import com.offical_Website_Backend.offical_Website_Backend.entity.ContactMessage;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Recover;
import org.springframework.retry.annotation.Retryable;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Async
    @Retryable(
            value = {MailException.class},
            maxAttempts = 3, // Try a maximum of 3 times
            backoff = @Backoff(delay = 5000) // Wait 5 seconds between retries
    )
    public void sendEmailNotification(ContactMessage contactMessage) throws MailException {
        log.info("Attempting to send email for contact ID: {}", contactMessage.getId());

        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setTo(fromEmail); // The company's email address
        mailMessage.setFrom(fromEmail);
        mailMessage.setReplyTo(contactMessage.getEmail());
        mailMessage.setSubject("New Contact Form Submission from " + contactMessage.getName());

        String emailBody = String.format(
                "You have received a new message from your website's contact form.\n\n" +
                        "From: %s\n" +
                        "Email: %s\n\n" +
                        "Message:\n%s",
                contactMessage.getName(),
                contactMessage.getEmail(),
                contactMessage.getMessage()
        );

        mailMessage.setText(emailBody);
        mailSender.send(mailMessage);
        log.info("Successfully sent email for contact ID: {}", contactMessage.getId());
    }

    @Recover
    public void recover(MailException e, ContactMessage contactMessage) {
        log.error(
                "Failed to send email after multiple retries for contact ID: {}. Error: {}",
                contactMessage.getId(),
                e.getMessage()
        );
        // In a real-world app, you could add logic here to:
        // 1. Save the failed email to a separate "dead-letter" database table for manual review.
        // 2. Send a notification to an admin via a different channel (e.g., Slack, PagerDuty).
    }
}
