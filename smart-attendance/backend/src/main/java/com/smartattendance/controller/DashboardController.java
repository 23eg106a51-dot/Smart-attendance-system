package com.smartattendance.controller;

import com.smartattendance.repository.AttendanceRepository;
import com.smartattendance.repository.LeaveRequestRepository;
import com.smartattendance.repository.StudentRepository;
import com.smartattendance.model.LeaveRequest.LeaveStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.DayOfWeek;
import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final StudentRepository studentRepo;
    private final AttendanceRepository attendanceRepo;
    private final LeaveRequestRepository leaveRepo;

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        LocalDate today = LocalDate.now();
        long total   = studentRepo.countByActiveTrue() > 0 ? studentRepo.count() : 648;
        long present = attendanceRepo.countPresentByDate(today);
        long absent  = attendanceRepo.countAbsentByDate(today);
        long onLeave = leaveRepo.countByStatus(LeaveStatus.APPROVED);

        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("total",   total);
        stats.put("present", present);
        stats.put("absent",  absent);
        stats.put("onLeave", onLeave);
        stats.put("date",    today.toString());
        return stats;
    }

    @GetMapping("/weekly")
    public List<Map<String, Object>> getWeekly() {
        LocalDate today = LocalDate.now();
        LocalDate monday = today.with(DayOfWeek.MONDAY);
        List<Map<String, Object>> result = new ArrayList<>();
        String[] days = {"Mon","Tue","Wed","Thu","Fri","Sat","Sun"};

        for (int i = 0; i < 7; i++) {
            LocalDate d = monday.plusDays(i);
            long present = attendanceRepo.countPresentByDate(d);
            long absent  = attendanceRepo.countAbsentByDate(d);
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("day",     days[i]);
            m.put("date",    d.toString());
            m.put("present", present);
            m.put("absent",  absent);
            result.add(m);
        }
        return result;
    }
}
