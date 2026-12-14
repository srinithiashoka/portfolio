
package com.srinithi.portfolio.service;

import com.srinithi.portfolio.entity.ContactMessage;
import com.srinithi.portfolio.exception.ContactMessageNotFoundException;
import com.srinithi.portfolio.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactMessageService {

    private final ContactMessageRepository contactMessageRepository;

    public ContactMessageService(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    // CREATE
    public ContactMessage saveContactMessage(ContactMessage contactMessage) {
        return contactMessageRepository.save(contactMessage);
    }

    // GET ALL
    public List<ContactMessage> getAllContactMessages() {
        return contactMessageRepository.findAll();
    }

    // GET BY ID
    public ContactMessage getContactMessageById(Long id) {
        return contactMessageRepository.findById(id)
                .orElseThrow(() ->
                        new ContactMessageNotFoundException(
                                "Contact message not found with ID: " + id
                        )
                );
    }
    // UPDATE
    public ContactMessage updateContactMessage(Long id, ContactMessage updatedMessage) {
        ContactMessage existingMessage = getContactMessageById(id);

        existingMessage.setName(updatedMessage.getName());
        existingMessage.setEmail(updatedMessage.getEmail());
        existingMessage.setSubject(updatedMessage.getSubject());
        existingMessage.setMessage(updatedMessage.getMessage());

        return contactMessageRepository.save(existingMessage);
    }

    // DELETE
    public void deleteContactMessage(Long id) {
        ContactMessage existingMessage = getContactMessageById(id);
        contactMessageRepository.delete(existingMessage);
    }
}
