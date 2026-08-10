package com.reliefops.user.service;

import java.util.List;

import com.reliefops.user.dto.LoginRequest;
import com.reliefops.user.dto.LoginResponse;
import com.reliefops.user.dto.RegisterRequest;
import com.reliefops.user.dto.UserResponse;

public interface UserService {

    UserResponse register(RegisterRequest request);

    LoginResponse login(LoginRequest request);

    List<UserResponse> getAllUsers();

    UserResponse getUserById(Long id);

    UserResponse updateUser(Long id, RegisterRequest request);

    UserResponse updateRole(Long id, String roleName);

    void deleteUser(Long id);

}