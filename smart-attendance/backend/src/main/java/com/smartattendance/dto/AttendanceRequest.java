package com.smartattendance.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class AttendanceRequest {
    private LocalDate date;
    private List<Record> records;

    @Data
    public static class Record {
        private Long studentId;
        private String status;   // PRESENT | ABSENT | LATE | LEAVE
    }
}