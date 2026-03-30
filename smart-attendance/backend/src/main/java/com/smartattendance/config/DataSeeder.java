package com.smartattendance.config;

import com.smartattendance.model.User;
import com.smartattendance.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;

    @Override
    public void run(String... args) {
        seedUser("Admin User",    "admin@school.edu",   "admin123",   User.Role.ADMIN);
        seedUser("Teacher Demo",  "teacher@school.edu", "teacher123", User.Role.TEACHER);
        seedUser("Student Demo",  "student@school.edu", "student123", User.Role.STUDENT);
    }

    private void seedUser(String name, String email, String pwd, User.Role role) {
        if (!userRepo.existsByEmail(email)) {
            userRepo.save(User.builder()
                    .name(name).email(email)
                    .password(encoder.encode(pwd))
                    .role(role).build());
            log.info("Created default user: {}", email);
        }
    }
}
