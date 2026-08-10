package com.reliefops.disaster.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.reliefops.disaster.entity.Disaster;

public interface DisasterRepository extends JpaRepository<Disaster, Long> {

}