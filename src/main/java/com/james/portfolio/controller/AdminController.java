package com.james.portfolio.controller;

import com.james.portfolio.dto.ProjectDto;
import com.james.portfolio.model.ContactMessage;
import com.james.portfolio.model.Project;
import com.james.portfolio.repository.ContactMessageRepository;
import com.james.portfolio.repository.ProjectRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final ProjectRepository projectRepository;
    private final ContactMessageRepository contactMessageRepository;

    @Value("${portfolio.admin.key}")
    private String adminKey;

    // Simple login check so the frontend can validate the key before storing it.
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        if (adminKey.equals(body.get("key"))) {
            return ResponseEntity.ok(Map.of("success", true));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("success", false));
    }

    @PostMapping("/projects")
    public ResponseEntity<Project> addProject(@Valid @RequestBody ProjectDto dto) {
        Project project = new Project();
        project.setTitle(dto.getTitle());
        project.setDescription(dto.getDescription());
        project.setTechStack(dto.getTechStack());
        project.setRepoUrl(dto.getRepoUrl());
        project.setDemoUrl(dto.getDemoUrl());
        project.setImageUrl(dto.getImageUrl());
        Project saved = projectRepository.save(project);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @DeleteMapping("/projects/{id}")
    public ResponseEntity<?> deleteProject(@PathVariable Long id) {
        if (!projectRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        projectRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/messages")
    public List<ContactMessage> getMessages() {
        return contactMessageRepository.findAll();
    }

    @PutMapping("/messages/{id}/read")
    public ResponseEntity<ContactMessage> markRead(@PathVariable Long id) {
        ContactMessage msg = contactMessageRepository.findById(id)
                .orElseThrow(() -> new com.james.portfolio.exception.NotFoundException("Message not found: " + id));
        msg.setRead(true);
        return ResponseEntity.ok(contactMessageRepository.save(msg));
    }

    @DeleteMapping("/messages/{id}")
    public ResponseEntity<?> deleteMessage(@PathVariable Long id) {
        if (!contactMessageRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        contactMessageRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
