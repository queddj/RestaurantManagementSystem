package com.oaxaca.services;

import com.oaxaca.models.User;
import com.oaxaca.repositories.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service class that provides business logic for managing users.
 * Provides methods for retrieving, saving, registering, and deleting users.
 */
@Service
public class UserService {
    private final UserRepository userRepository;

    /**
     * Constructs a UserService with the provided UserRepository.
     *
     * @param userRepository the repository used to interact with the user data
     */
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Retrieves all users from the repository.
     *
     * @return a list of all User objects
     */
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    /**
     * Saves a user to the repository.
     *
     * @param user the user object to be saved
     * @return the saved User object
     */
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    /**
     * Registers a new customer by creating a new User with predefined values.
     * The default values for the username, status, and role are "Guest", "ACTIVE", and "CUSTOMER" respectively.
     *
     * @return the registered User object
     */
    public User registerCustomer() {
        User user = new User("Guest", "ACTIVE", "CUSTOMER");
        return userRepository.save(user);
    }

    /**
     * Retrieves all users with the "CUSTOMER" role.
     *
     * @return a list of User objects with the "CUSTOMER" role
     */
    public List<User> getAllCustomers() {
        return userRepository.findByRole("CUSTOMER");
    }

    /**
     * Deletes a user by their ID.
     *
     * @param id the ID of the user to be deleted
     * @return false, indicating the method has no specific return value for deletion
     */
    public boolean deleteUser(Long id) {
        userRepository.deleteById(id);
        return false;
    }
}