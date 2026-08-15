package com.james.portfolio.controller;

import com.james.portfolio.dto.ContactMessageDto;
import com.james.portfolio.model.ContactMessage;
import com.james.portfolio.repository.ContactMessageRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactMessageRepository contactMessageRepository;

    @PostMapping
    public ResponseEntity<?> submitMessage(@Valid @RequestBody ContactMessageDto dto) {
        ContactMessage message = new ContactMessage();
        message.setName(dto.getName());
        message.setEmail(dto.getEmail());
        message.setMessage(dto.getMessage());
        contactMessageRepository.save(message);
        return ResponseEntity.status(HttpStatus.CREATED).body(message);
    }
}
