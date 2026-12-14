
package com.srinithi.portfolio.service;

import com.srinithi.portfolio.entity.ContactMessage;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendContactNotification(ContactMessage contact) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo("srinithiashokan30@gmail.com");
        message.setFrom("srinithiashokan30@gmail.com");

        message.setSubject("New Portfolio Contact Message");

        message.setText(
                "You received a new contact message.\n\n" +
                "Name: " + contact.getName() + "\n" +
                "Email: " + contact.getEmail() + "\n" +
                "Subject: " + contact.getSubject() + "\n" +
                "Message: " + contact.getMessage()
        );

        mailSender.send(message);
    }
}
