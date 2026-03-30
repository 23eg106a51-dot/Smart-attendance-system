package com.smartattendance.controller;

import com.smartattendance.dto.AttendanceRequest;
import com.smartattendance.dto.AttendanceReportDTO;
import com.smartattendance.model.Attendance;
import com.smartattendance.model.Attendance.Status;
import com.smartattendance.model.Student;
import com.smartattendance.repository.AttendanceRepository;
import com.smartattendance.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceRepository attendanceRepo;
    private final StudentRepository studentRepo;

    /** GET /api/attendance?date=2026-03-09 */
    @GetMapping
    public List<Attendance> getByDate(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return attendanceRepo.findByDate(date);
    }

    /** POST /api/attendance/mark  – bulk mark attendance */
    @PostMapping("/mark")
    public ResponseEntity<?> mark(@RequestBody AttendanceRequest req, Authentication auth) {
        List<Attendance> saved = new ArrayList<>();
        for (AttendanceRequest.Record r : req.getRecords()) {
            studentRepo.findById(r.getStudentId()).ifPresent(student -> {
                Attendance a = attendanceRepo.findByStudentAndDate(student, req.getDate())
                        .orElse(Attendance.builder().student(student).date(req.getDate()).build());
                a.setStatus(Status.valueOf(r.getStatus().toUpperCase()));
                a.setMethod(Attendance.Method.MANUAL);
                a.setMarkedBy(auth.getName());
                saved.add(attendanceRepo.save(a));
            });
        }
        return ResponseEntity.ok(Map.of("marked", saved.size(), "date", req.getDate()));
    }

    /** POST /api/attendance/face – mark single student via face recognition */
    @PostMapping("/face")
    public ResponseEntity<?> markFace(@RequestBody Map<String, Object> body, Authentication auth) {
        Long studentId = Long.valueOf(body.get("studentId").toString());
        LocalDate date = LocalDate.parse(body.getOrDefault("date", LocalDate.now().toString()).toString());

        return studentRepo.findById(studentId).map(student -> {
            Attendance a = attendanceRepo.findByStudentAndDate(student, date)
                    .orElse(Attendance.builder().student(student).date(date).build());
            a.setStatus(Status.PRESENT);
            a.setMethod(Attendance.Method.FACE);
            a.setMarkedBy(auth.getName());
            attendanceRepo.save(a);
            return ResponseEntity.ok(Map.of("studentId", studentId, "status", "PRESENT", "date", date));
        }).orElse(ResponseEntity.notFound().build());
    }

    /** GET /api/attendance/student/{id} */
    @GetMapping("/student/{id}")
    public ResponseEntity<?> getStudentAttendance(
            @PathVariable Long id,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {

        return studentRepo.findById(id).map(student -> {
            LocalDate start = from != null ? from : LocalDate.now().withDayOfMonth(1);
            LocalDate end   = to   != null ? to   : LocalDate.now();
            List<Attendance> list = attendanceRepo.findByStudentAndDateBetween(student, start, end);
            return ResponseEntity.ok(list);
        }).orElse(ResponseEntity.notFound().build());
    }

    /** GET /api/attendance/report?month=2026-03 */
    @GetMapping("/report")
    public List<AttendanceReportDTO> getReport(@RequestParam(required = false) String month) {
        YearMonth ym = month != null ? YearMonth.parse(month) : YearMonth.now();
        LocalDate from = ym.atDay(1);
        LocalDate to   = ym.atEndOfMonth();

        List<Student> students = studentRepo.findByActiveTrue();
        List<AttendanceReportDTO> report = new ArrayList<>();

        long totalDays = from.datesUntil(to.plusDays(1)).count();

        for (Student s : students) {
            List<Attendance> records = attendanceRepo.findByStudentAndDateBetween(s, from, to);
            long present = records.stream().filter(a -> a.getStatus() == Status.PRESENT).count();
            long absent  = records.stream().filter(a -> a.getStatus() == Status.ABSENT).count();
            long late    = records.stream().filter(a -> a.getStatus() == Status.LATE).count();
            long leave   = records.stream().filter(a -> a.getStatus() == Status.LEAVE).count();

            report.add(AttendanceReportDTO.builder()
                    .id(s.getId()).name(s.getName()).rollNo(s.getRollNo())
                    .present((int) present).absent((int) absent)
                    .late((int) late).leave((int) leave).total((int) totalDays)
                    .build());
        }
        return report;
    }
}
