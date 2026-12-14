package com.srinithi.portfolio.service;

import com.srinithi.portfolio.entity.ContactMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger logger =
            LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String gmailUsername;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendContactNotification(ContactMessage contact) {

        try {
            SimpleMailMessage message = new SimpleMailMessage();

            message.setTo("srinithiashokan30@gmail.com");
            message.setFrom(gmailUsername);

            message.setSubject("New Portfolio Contact Message");

            message.setText(
                    "You received a new contact message.\n\n" +
                    "Name: " + contact.getName() + "\n" +
                    "Email: " + contact.getEmail() + "\n" +
                    "Subject: " + contact.getSubject() + "\n" +
                    "Message: " + contact.getMessage()
            );

            mailSender.send(message);

            logger.info("Contact notification email sent successfully.");

        } catch (MailException e) {

            logger.error(
                    "Failed to send contact notification email: {}",
                    e.getMessage(),
                    e
            );
        }
    }
}