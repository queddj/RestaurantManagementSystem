package com.oaxaca.services;

import com.oaxaca.models.RegisteredUser;
import com.oaxaca.models.Role;
import com.oaxaca.repositories.RegisteredUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.List;
import java.util.Optional;

@Service
public class RegisteredUserService {

    @Autowired
    private RegisteredUserRepository userRepository;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public List<RegisteredUser> getAllUsers() {
        return userRepository.findAll();
    }

    public Optional<RegisteredUser> getUserById(Long id) {
        return userRepository.findById(id);
    }

    public RegisteredUser createUser(String username, String password, String roleString) {
    	Role role;
    	try {
            role = Role.valueOf(roleString.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid role");
        }

        String hashedPassword = passwordEncoder.encode(rawPassword);
    	
    	RegisteredUser user = new RegisteredUser(username, hashedPassword, role);
        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
