package com.smartattendance.controller;

import com.smartattendance.model.Student;
import com.smartattendance.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentRepository studentRepo;

    @GetMapping
    public List<Student> getAll(@RequestParam(required = false) String q,
                                @RequestParam(required = false) String dept) {
        if (q != null && !q.isBlank()) return studentRepo.search(q);
        if (dept != null && !dept.isBlank()) return studentRepo.findByDepartment(dept);
        return studentRepo.findByActiveTrue();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getById(@PathVariable Long id) {
        return studentRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','TEACHER')")
    public ResponseEntity<Student> create(@RequestBody Student student) {
        return ResponseEntity.ok(studentRepo.save(student));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','TEACHER')")
    public ResponseEntity<Student> update(@PathVariable Long id, @RequestBody Student updated) {
        return studentRepo.findById(id).map(s -> {
            s.setName(updated.getName());
            s.setEmail(updated.getEmail());
            s.setPhone(updated.getPhone());
            s.setDepartment(updated.getDepartment());
            s.setClassName(updated.getClassName());
            return ResponseEntity.ok(studentRepo.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        studentRepo.findById(id).ifPresent(s -> { s.setActive(false); studentRepo.save(s); });
        return ResponseEntity.ok("Student deactivated");
    }
}
