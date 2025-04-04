package com.oaxaca.services;

import com.oaxaca.models.RegisteredUser;
import com.oaxaca.models.Role;
import com.oaxaca.repositories.RegisteredUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.util.ArrayList;

/**
 * Service class that handles the business logic related to registered users.
 * Provides methods for retrieving, creating, and deleting users, as well as fetching usernames.
 */
@Service
public class RegisteredUserService {

    @Autowired
    private RegisteredUserRepository userRepository;

    /**
     * Retrieves all registered users.
     *
     * @return a list of all RegisteredUser objects
     */
    public List<RegisteredUser> getAllUsers() {
        return userRepository.findAll();
    }

    /**
     * Retrieves all usernames of the registered users.
     *
     * @return a list of usernames as strings
     */
    public List<String> getAllUsernames() {
        List<RegisteredUser> users = userRepository.findAll();
        List<String> usernames = new ArrayList<>();

        for (RegisteredUser user : users) {
            usernames.add(user.getUsername());
        }
        return usernames;
    }

    /**
     * Retrieves a registered user by their ID.
     *
     * @param id the ID of the user to be retrieved
     * @return an Optional containing the RegisteredUser if found, otherwise empty
     */
    public Optional<RegisteredUser> getUserById(Long id) {
        return userRepository.findById(id);
    }

    /**
     * Creates a new user with the provided username, password, and role.
     * The role is expected to be provided as a string and is converted to a Role enum.
     *
     * @param username the username for the new user
     * @param password the password for the new user
     * @param roleString the role for the new user, as a string
     * @return the created RegisteredUser object
     * @throws IllegalArgumentException if the role string is invalid
     */
    public RegisteredUser createUser(String username, String password, String roleString) {
        Role role;
        try {
            role = Role.valueOf(roleString.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid role");
        }

        RegisteredUser user = new RegisteredUser(username, password, role);
        return userRepository.save(user);
    }

    /**
     * Deletes a registered user by their ID.
     *
     * @param id the ID of the user to be deleted
     */
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}