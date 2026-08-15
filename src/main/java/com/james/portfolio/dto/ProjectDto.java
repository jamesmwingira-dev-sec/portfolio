package com.james.portfolio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProjectDto {

    @NotBlank(message = "Title is required")
    @Size(max = 120, message = "Title must be under 120 characters")
    private String title;

    @Size(max = 1000, message = "Description must be under 1000 characters")
    private String description;

    private String techStack;

    private String repoUrl;

    private String demoUrl;

    private String imageUrl;
}
