package com.oaxaca.controllers;

import com.oaxaca.services.RegisteredUserService;
import com.oaxaca.models.RegisteredUser;
import com.oaxaca.models.Role;
import com.oaxaca.repositories.RegisteredUserRepository;
import com.oaxaca.utils.PasswordUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.List;

/**
 * REST controller for handling requests related to registered users.
 * Provides endpoints to login, register, retrieve all users, and delete users.
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class RegisteredUserController {

    @Autowired
    private RegisteredUserRepository userRepository;

    @Autowired
    private RegisteredUserService userService;

    /**
     * Retrieves a list of all registered users.
     *
     * @return a List of RegisteredUser objects
     */
    @GetMapping("/all")
    public List<RegisteredUser> getAllUsers() {
        return userService.getAllUsers();
    }

    /**
     * Retrieves a list of all usernames.
     *
     * @return a List of usernames as strings
     */
    @GetMapping("/usernames")
    public List<String> getAllUsernames() {
        return userService.getAllUsernames();
    }

    /**
     * Authenticates a user by verifying their username and password.
     * If successful, returns the user's role and worker id.
     *
     * @param request a map containing the username and password
     * @return a map with authentication results, including success status, role, and worker id
     */
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        Optional<RegisteredUser> userOpt = userRepository.findByUsername(username);
        Map<String, Object> response = new HashMap<>();

        if (userOpt.isPresent()) {
            RegisteredUser user = userOpt.get();
            if (PasswordUtils.checkPassword(password, user.getPassword())) {
                response.put("success", true);
                response.put("role", user.getRole());
                response.put("workerID", user.getId());
                return response;
            } else {
                response.put("success", false);
                response.put("message", "Invalid password.");
                return response;
            }
        } else {
            response.put("success", false);
            response.put("message", "User not found.");
            return response;
        }
    }

    /**
     * Registers a new user by accepting their username, password, and role.
     * The password is hashed before being saved in the database.
     *
     * @param request a map containing the username, password, and role
     * @return a map with the success status and a message indicating whether the registration was successful
     */
    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");
        String roleString = request.get("role");

        Map<String, Object> response = new HashMap<>();

        try {
            Role role = Role.valueOf(roleString.toUpperCase());
            String hashedPassword = PasswordUtils.hashPassword(password);
            RegisteredUser newUser = new RegisteredUser(username, hashedPassword, role);
            userRepository.save(newUser);
            response.put("success", true);
            response.put("message", "User registered successfully.");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

    /**
     * Deletes a user by their id.
     *
     * @param id the id of the user to be deleted
     * @return a ResponseEntity with a success message
     */
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteWorker(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok().body("{\"message\": \"Item removed successfully\"}");
    }
}
