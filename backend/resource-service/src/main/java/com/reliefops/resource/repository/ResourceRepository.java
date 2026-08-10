package com.reliefops.resource.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.reliefops.resource.entity.Resource;

public interface ResourceRepository extends JpaRepository<Resource, Long> {

}