package com.oaxaca.controllers;

import com.oaxaca.models.RegisteredUser;
import com.oaxaca.models.Role;
import com.oaxaca.services.RegisteredUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/users")
public class RegisteredUserController {

    @Autowired
    private RegisteredUserService userService;

    @GetMapping
    public List<RegisteredUser> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/{id}")
    public Optional<RegisteredUser> getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    @PostMapping
    public RegisteredUser createUser(@RequestParam String username, @RequestParam String password, @RequestParam Role role) {
        return userService.createUser(username, password, role);
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
}
