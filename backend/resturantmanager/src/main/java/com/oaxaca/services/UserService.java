package com.oaxaca.services;

import com.oaxaca.models.User;
import com.oaxaca.repositories.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }

    public User registerCustomer() {
        User user = new User("Guest", "ACTIVE", "CUSTOMER");
        return userRepository.save(user);
    }
    
    public List<User> getAllCustomers() {
        return userRepository.findByRole("CUSTOMER");
    }
    
    public boolean deleteUser(Long id) {
        userRepository.deleteById(id);
		return false;
    }
}
