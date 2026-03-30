package com.smartattendance.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AttendanceReportDTO {
    private Long id;
    private String name;
    private String rollNo;
    private int present;
    private int absent;
    private int late;
    private int leave;
    private int total;
}