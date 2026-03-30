package com.smartattendance.repository;

import com.smartattendance.model.LeaveRequest;
import com.smartattendance.model.LeaveRequest.LeaveStatus;
import com.smartattendance.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {
    List<LeaveRequest> findByStudentOrderByAppliedAtDesc(Student student);
    List<LeaveRequest> findByStatusOrderByAppliedAtDesc(LeaveStatus status);
    List<LeaveRequest> findAllByOrderByAppliedAtDesc();
    long countByStatus(LeaveStatus status);
}
