-- RELIEFOPS MySQL Database Schema & ER Model
-- Enterprise Disaster Relief & Resource Management System

CREATE DATABASE IF NOT EXISTS reliefops_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE reliefops_db;

-- 1. Users & Authentication
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('CITIZEN', 'VOLUNTEER', 'FIELD_OFFICER', 'COORDINATOR', 'ADMIN') NOT NULL DEFAULT 'CITIZEN',
    phone VARCHAR(32),
    department VARCHAR(255),
    badge_number VARCHAR(64),
    is_verified BOOLEAN DEFAULT FALSE,
    status ENUM('AVAILABLE', 'ON_MISSION', 'OFFLINE') DEFAULT 'AVAILABLE',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_role (role),
    INDEX idx_user_status (status)
) ENGINE=InnoDB;

-- 2. Disasters Incident Register
CREATE TABLE IF NOT EXISTS disasters (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    type ENUM('FLOOD', 'EARTHQUAKE', 'CYCLONE', 'LANDSLIDE', 'WILDFIRE', 'TSUNAMI', 'INDUSTRIAL_ACCIDENT') NOT NULL,
    severity ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL,
    description TEXT,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    location_name VARCHAR(255) NOT NULL,
    state VARCHAR(100) NOT NULL,
    country VARCHAR(100) DEFAULT 'India',
    affected_population INT DEFAULT 0,
    radius_km DECIMAL(6,2) DEFAULT 10.0,
    status ENUM('ACTIVE', 'CONTAINED', 'RESOLVED') DEFAULT 'ACTIVE',
    source VARCHAR(64) DEFAULT 'GOVT_ALERT',
    ai_severity_score INT DEFAULT 50,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_disaster_status (status),
    INDEX idx_disaster_type (type),
    INDEX idx_disaster_location (latitude, longitude)
) ENGINE=InnoDB;

-- 3. Citizen Emergency Requests
CREATE TABLE IF NOT EXISTS emergency_requests (
    id VARCHAR(64) PRIMARY KEY,
    citizen_id VARCHAR(64),
    citizen_name VARCHAR(255) NOT NULL,
    phone VARCHAR(32) NOT NULL,
    title VARCHAR(255) NOT NULL,
    category ENUM('MEDICAL', 'FOOD_WATER', 'EVACUATION', 'SHELTER', 'RESCUE', 'OTHER') NOT NULL,
    severity ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL,
    description TEXT,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    address TEXT NOT NULL,
    status ENUM('PENDING', 'DISPATCHED', 'IN_PROGRESS', 'RESOLVED', 'CANCELLED') DEFAULT 'PENDING',
    media_url VARCHAR(512),
    assigned_volunteer_id VARCHAR(64),
    people_count INT DEFAULT 1,
    ai_priority_score INT DEFAULT 50,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (citizen_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_volunteer_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_request_status (status),
    INDEX idx_request_priority (ai_priority_score DESC)
) ENGINE=InnoDB;

-- 4. Resource Stock Inventory
CREATE TABLE IF NOT EXISTS resources (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category ENUM('FOOD', 'WATER', 'MEDICINE', 'VEHICLE', 'DOCTOR', 'AMBULANCE', 'SHELTER_KIT', 'POWER_GENERATOR') NOT NULL,
    quantity INT NOT NULL DEFAULT 0,
    unit VARCHAR(32) NOT NULL,
    location_name VARCHAR(255) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    warehouse_id VARCHAR(64) NOT NULL,
    min_threshold INT DEFAULT 10,
    status ENUM('IN_STOCK', 'LOW_STOCK', 'DISPATCHED', 'DEPLETED') DEFAULT 'IN_STOCK',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_resource_category (category),
    INDEX idx_resource_status (status)
) ENGINE=InnoDB;

-- 5. Shelters & Relief Camps
CREATE TABLE IF NOT EXISTS shelters (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    capacity INT NOT NULL,
    current_occupancy INT DEFAULT 0,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    address TEXT NOT NULL,
    contact_person VARCHAR(255),
    contact_phone VARCHAR(32),
    supplies_status ENUM('GOOD', 'NEEDS_FOOD', 'NEEDS_MEDICAL', 'CRITICAL') DEFAULT 'GOOD',
    is_govt_approved BOOLEAN DEFAULT TRUE,
    type ENUM('RELIEF_CAMP', 'HOSPITAL', 'COMMUNITY_CENTER', 'TEMPORARY_SHELTER') DEFAULT 'RELIEF_CAMP',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
