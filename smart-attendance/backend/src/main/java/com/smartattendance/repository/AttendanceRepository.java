package com.smartattendance.repository;

import com.smartattendance.model.Attendance;
import com.smartattendance.model.Attendance.Status;
import com.smartattendance.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByDate(LocalDate date);

    List<Attendance> findByStudentAndDateBetween(Student student, LocalDate from, LocalDate to);

    Optional<Attendance> findByStudentAndDate(Student student, LocalDate date);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.student = :s AND a.status = :status")
    long countByStudentAndStatus(@Param("s") Student s, @Param("status") Status status);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.date = :date AND a.status = 'PRESENT'")
    long countPresentByDate(@Param("date") LocalDate date);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.date = :date AND a.status = 'ABSENT'")
    long countAbsentByDate(@Param("date") LocalDate date);

    @Query("SELECT a FROM Attendance a WHERE a.date BETWEEN :from AND :to")
    List<Attendance> findByDateRange(@Param("from") LocalDate from, @Param("to") LocalDate to);

    @Query("SELECT a.date, COUNT(a), SUM(CASE WHEN a.status='PRESENT' THEN 1 ELSE 0 END) " +
           "FROM Attendance a WHERE a.date BETWEEN :from AND :to GROUP BY a.date ORDER BY a.date")
    List<Object[]> getDailySummary(@Param("from") LocalDate from, @Param("to") LocalDate to);
}
