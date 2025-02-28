package com.oaxaca.controllers;

import com.oaxaca.models.RegisteredUser;
import com.oaxaca.repositories.RegisteredUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth") // Matches frontend request
@CrossOrigin(origins = "http://localhost:3000") // Allows frontend requests
public class RegisteredUserController {

    @Autowired
    private RegisteredUserRepository userRepository;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");
        
     // Log the username to confirm it's correct
        System.out.println("Login attempt for username: " + username);

        Optional<RegisteredUser> userOpt = userRepository.findByUsername(username);
        Map<String, Object> response = new HashMap<>();
        
        if (userOpt.isPresent()) {
            RegisteredUser user = userOpt.get();
            if (user.getPassword().equals(password)) {
                response.put("success", true);
                response.put("role", user.getRole());
                return response;
            } else {
                // Password mismatch
                response.put("success", false);
                response.put("message", "Invalid password.");
                return response;
            }
        } else {
            // Username not found
            response.put("success", false);
            response.put("message", "User not found.");
            return response;
        }
    }

}
