package com.reliefops.user.config;

import java.util.Optional;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.reliefops.user.entity.AccountStatus;
import com.reliefops.user.entity.Role;
import com.reliefops.user.entity.User;
import com.reliefops.user.repository.UserRepository;

@Component
public class UserDataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserDataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        seedUser("admin@reliefops.com", "password123", "NEOC Master Admin", "+919876543210", Role.ADMIN);
        seedUser("ngo@reliefops.com", "password123", "Relief India NGO Partner", "+919876543211", Role.NGO);
        seedUser("field@reliefops.com", "password123", "Inspector Field Commander", "+919876543212", Role.FIELD_OFFICER);
        seedUser("volunteer@reliefops.com", "password123", "Vikram Volunteer Commander", "+919876543214", Role.VOLUNTEER);
        seedUser("citizen@reliefops.com", "password123", "Priya Nair Citizen", "+919876543213", Role.CITIZEN);
    }

    private void seedUser(String email, String password, String fullName, String phone, Role role) {
        Optional<User> existingUserOpt = userRepository.findByEmail(email);

        if (existingUserOpt.isPresent()) {
            User existingUser = existingUserOpt.get();
            existingUser.setRole(role);
            existingUser.setPassword(passwordEncoder.encode(password));
            existingUser.setStatus(AccountStatus.ACTIVE);
            userRepository.save(existingUser);
        } else {
            User user = new User();
            user.setEmail(email);
            user.setPassword(passwordEncoder.encode(password));
            user.setFullName(fullName);
            user.setPhone(phone);
            user.setRole(role);
            user.setStatus(AccountStatus.ACTIVE);
            userRepository.save(user);
        }
    }
}
