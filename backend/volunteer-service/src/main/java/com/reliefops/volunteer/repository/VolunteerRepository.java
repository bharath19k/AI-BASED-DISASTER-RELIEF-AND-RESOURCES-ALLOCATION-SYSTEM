package com.reliefops.volunteer.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.reliefops.volunteer.entity.Volunteer;

public interface VolunteerRepository extends JpaRepository<Volunteer, Long> {

    Optional<Volunteer> findByEmail(String email);

}