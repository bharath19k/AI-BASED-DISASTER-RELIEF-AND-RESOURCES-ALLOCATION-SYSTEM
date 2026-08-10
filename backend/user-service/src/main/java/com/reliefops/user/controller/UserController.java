package com.reliefops.user.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.reliefops.user.dto.LoginRequest;
import com.reliefops.user.dto.LoginResponse;
import com.reliefops.user.dto.RegisterRequest;
import com.reliefops.user.dto.UserResponse;
import com.reliefops.user.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Register (Public endpoint - defaults strictly to Role.CITIZEN)
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse register(@Valid @RequestBody RegisterRequest request) {

        return userService.register(request);

    }

    // Login
    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {

        return userService.login(request);

    }

    // Get All Users (Admin only)
    @GetMapping
    public List<UserResponse> getAllUsers() {

        return userService.getAllUsers();

    }

    // Get User By Id
    @GetMapping("/{id}")
    public UserResponse getUserById(@PathVariable Long id) {

        return userService.getUserById(id);

    }

    // Update User
    @PutMapping("/{id}")
    public UserResponse updateUser(@PathVariable Long id,
                                   @Valid @RequestBody RegisterRequest request) {

        return userService.updateUser(id, request);

    }

    // Promote / Update User Role (Admin only)
    @PutMapping("/{id}/role")
    public UserResponse updateUserRole(@PathVariable Long id,
                                       @RequestParam String role) {

        return userService.updateRole(id, role);

    }

    // Delete User (Admin only)
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteUser(@PathVariable Long id) {

        userService.deleteUser(id);

    }

}