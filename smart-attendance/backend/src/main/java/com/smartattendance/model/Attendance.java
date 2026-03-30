package com.smartattendance.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "attendance",
       uniqueConstraints = @UniqueConstraint(columnNames = {"student_id", "date"}))
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "student_id")
    private Student student;

    @Column(nullable = false)
    private LocalDate date;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    @Column(name = "marked_at")
    private LocalTime markedAt;

    @Column(name = "marked_by")
    private String markedBy;   // email of teacher/admin

    @Column(name = "method")
    @Enumerated(EnumType.STRING)
    private Method method;

    @Column(name = "class_name")
    private String className;

    @PrePersist
    public void prePersist() {
        markedAt = LocalTime.now();
    }

    public enum Status {
        PRESENT, ABSENT, LATE, LEAVE
    }

    public enum Method {
        FACE, MANUAL, QR
    }
}
