package com.oaxaca.controllers;

import com.oaxaca.models.RegisteredUser;
import com.oaxaca.repositories.RegisteredUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth") // Matches frontend request
@CrossOrigin(origins = "http://localhost:3000") // Allows frontend requests
public class RegisteredUserController {

    @Autowired
    private RegisteredUserRepository userRepository;

    @PostMapping("/login")  // Handles login
    public Map<String, Object> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        Optional<RegisteredUser> userOpt = userRepository.findByUsername(username);
        Map<String, Object> response = new HashMap<>();

        if (userOpt.isPresent()) {
            RegisteredUser user = userOpt.get();
            if (user.getPassword().equals(password)) {  // No hashing, direct comparison
                response.put("success", true);
                response.put("role", user.getRole()); // Sends role to frontend
                return response;
            }
        }

        response.put("success", false);
        return response;
    }
}
