package com.oaxaca.controllers;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;  
import com.oaxaca.models.User;
import com.oaxaca.repositories.UserRepository;
import com.oaxaca.services.UserService;

/**
 * REST controller for handling requests related to users.
 * Provides endpoints to create a user, retrieve all customers, and delete a user.
 */
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserService userService;

    /**
     * Creates a new user with the role of "CUSTOMER" and sets their status to "ACTIVE".
     *
     * @param user the User object containing user details
     * @return a ResponseEntity containing the saved user or an error message
     */
    @PostMapping
    public ResponseEntity<?> createUser(@RequestBody User user) {
        try {
            // Generate a new customer
            User newUser = new User();
            newUser.setName(user.getName());
            newUser.setRole("CUSTOMER");
            newUser.setFlag("ACTIVE");

            // Save user
            User savedUser = userRepository.save(newUser);

            return ResponseEntity.ok(savedUser);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error creating user");
        }
    }
    
    /**
     * Retrieves a list of all customers.
     *
     * @return a ResponseEntity containing a list of users with the "CUSTOMER" role
     */
    @GetMapping("/customers")
    public ResponseEntity<List<User>> getAllCustomers() {
        return ResponseEntity.ok(userService.getAllCustomers());
    }
    
    /**
     * Deletes a user by their id.
     *
     * @param id the id of the user to be deleted
     * @return a ResponseEntity with a success message
     */
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteCustomer(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok().body("{\"message\": \"Item removed successfully\"}");
    }
}