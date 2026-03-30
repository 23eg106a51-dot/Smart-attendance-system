package com.smartattendance.controller;

import com.smartattendance.model.LeaveRequest;
import com.smartattendance.model.LeaveRequest.LeaveStatus;
import com.smartattendance.repository.LeaveRequestRepository;
import com.smartattendance.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leave")
@RequiredArgsConstructor
public class LeaveController {

    private final LeaveRequestRepository leaveRepo;
    private final StudentRepository studentRepo;

    @GetMapping
    public List<LeaveRequest> getAll(@RequestParam(required = false) String status) {
        if (status != null) return leaveRepo.findByStatusOrderByAppliedAtDesc(LeaveStatus.valueOf(status.toUpperCase()));
        return leaveRepo.findAllByOrderByAppliedAtDesc();
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<?> getByStudent(@PathVariable Long studentId) {
        return studentRepo.findById(studentId).map(s ->
                ResponseEntity.ok(leaveRepo.findByStudentOrderByAppliedAtDesc(s))
        ).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/apply")
    public ResponseEntity<?> apply(@RequestBody Map<String, Object> body) {
        Long studentId = body.get("studentId") != null
                ? Long.valueOf(body.get("studentId").toString())
                : null;

        // Allow applying by rollNo or studentId
        var studentOpt = studentId != null
                ? studentRepo.findById(studentId)
                : studentRepo.findByRollNo(body.getOrDefault("rollNo", "").toString());

        return studentOpt.map(student -> {
            LeaveRequest leave = LeaveRequest.builder()
                    .student(student)
                    .fromDate(java.time.LocalDate.parse(body.get("from").toString()))
                    .toDate(java.time.LocalDate.parse(body.get("to").toString()))
                    .reason(body.get("reason").toString())
                    .days(Integer.valueOf(body.getOrDefault("days", "1").toString()))
                    .status(LeaveStatus.PENDING)
                    .build();
            return ResponseEntity.ok(leaveRepo.save(leave));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id,
                                          @RequestBody Map<String, String> body,
                                          Authentication auth) {
        return leaveRepo.findById(id).map(leave -> {
            leave.setStatus(LeaveStatus.valueOf(body.get("status").toUpperCase()));
            leave.setReviewedBy(auth.getName());
            leave.setReviewedAt(LocalDateTime.now());
            if (body.containsKey("remarks")) leave.setRemarks(body.get("remarks"));
            return ResponseEntity.ok(leaveRepo.save(leave));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        leaveRepo.deleteById(id);
        return ResponseEntity.ok("Deleted");
    }
}
