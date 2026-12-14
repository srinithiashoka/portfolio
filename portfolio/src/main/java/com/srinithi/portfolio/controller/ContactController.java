
package com.srinithi.portfolio.controller;

import com.srinithi.portfolio.dto.ContactMessageRequest;
import com.srinithi.portfolio.entity.ContactMessage;
import com.srinithi.portfolio.service.ContactMessageService;
import com.srinithi.portfolio.service.EmailService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(
    name = "Contact API",
    description = "Manage contact messages submitted through the personal portfolio"
)
public class ContactController {

    private final ContactMessageService contactMessageService;
    private final EmailService emailService;

    public ContactController(
            ContactMessageService contactMessageService,
            EmailService emailService) {

        this.contactMessageService = contactMessageService;
        this.emailService = emailService;
    }

    // CREATE - POST
    @Operation(
        summary = "Submit contact message",
        description = "Submit a new contact message. The message is saved and a Gmail notification is sent."
    )
    @PostMapping
    public ResponseEntity<String> submitContact(
            @Valid @RequestBody ContactMessageRequest request) {

        ContactMessage contactMessage = new ContactMessage();

        contactMessage.setName(request.getName());
        contactMessage.setEmail(request.getEmail());
        contactMessage.setSubject(request.getSubject());
        contactMessage.setMessage(request.getMessage());

        contactMessageService.saveContactMessage(contactMessage);

        emailService.sendContactNotification(contactMessage);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("Contact message submitted successfully!");
    }

    // GET ALL CONTACTS
    @Operation(
        summary = "Get all contact messages",
        description = "Retrieve all contact messages submitted through the portfolio."
    )
    @GetMapping
    public ResponseEntity<List<ContactMessage>> getAllContacts() {

        return ResponseEntity.ok(
                contactMessageService.getAllContactMessages()
        );
    }

    // GET CONTACT BY ID
    @Operation(
        summary = "Get contact message by ID",
        description = "Retrieve a specific contact message using its ID."
    )
    @GetMapping("/{id}")
    public ResponseEntity<ContactMessage> getContactById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                contactMessageService.getContactMessageById(id)
        );
    }

    // UPDATE CONTACT
    @Operation(
        summary = "Update contact message",
        description = "Update an existing contact message using its ID."
    )
    @PutMapping("/{id}")
    public ResponseEntity<ContactMessage> updateContact(
            @PathVariable Long id,
            @Valid @RequestBody ContactMessageRequest request) {

        ContactMessage updatedMessage = new ContactMessage();

        updatedMessage.setName(request.getName());
        updatedMessage.setEmail(request.getEmail());
        updatedMessage.setSubject(request.getSubject());
        updatedMessage.setMessage(request.getMessage());

        return ResponseEntity.ok(
                contactMessageService.updateContactMessage(id, updatedMessage)
        );
    }

    // DELETE CONTACT
    @Operation(
        summary = "Delete contact message",
        description = "Delete an existing contact message using its ID."
    )
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteContact(
            @PathVariable Long id) {

        contactMessageService.deleteContactMessage(id);

        return ResponseEntity.ok(
                "Contact message deleted successfully!"
        );
    }
}