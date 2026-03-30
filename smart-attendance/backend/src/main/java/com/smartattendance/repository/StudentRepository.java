package com.smartattendance.repository;

import com.smartattendance.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByRollNo(String rollNo);
    List<Student> findByDepartment(String department);
    List<Student> findByClassName(String className);
    List<Student> findByActiveTrue();
    long countByActiveTrue();

    @Query("SELECT s FROM Student s WHERE s.active = true AND " +
           "(LOWER(s.name) LIKE LOWER(CONCAT('%',:q,'%')) OR LOWER(s.rollNo) LIKE LOWER(CONCAT('%',:q,'%')))")
    List<Student> search(String q);
}
