package com.james.portfolio.config;

import com.james.portfolio.model.Project;
import com.james.portfolio.repository.ProjectRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProjectRepository projectRepository;

    public DataSeeder(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Override
    public void run(String... args) {
        if (projectRepository.count() == 0) {
            projectRepository.save(new Project(null,
                    "Mobile App Pentest Report",
                    "Security assessment of an Android e-commerce app covering static and dynamic analysis, insecure storage, and network traffic inspection.",
                    "Android,Burp Suite,MobSF",
                    "https://github.com/your-username/mobile-pentest",
                    null,
                    null));
            projectRepository.save(new Project(null,
                    "LLM-Based Vulnerability Detection",
                    "Fine-tuned a language model to flag vulnerable code patterns, replicating and extending a published detection benchmark.",
                    "Python,PyTorch,Google Colab",
                    "https://github.com/your-username/llm-vuln-detection",
                    null,
                    null));
        }
    }
}
