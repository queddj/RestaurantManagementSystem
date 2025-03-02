package com.oaxaca.services;

import com.oaxaca.models.RegisteredUser;
import com.oaxaca.models.Role;
import com.oaxaca.repositories.RegisteredUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.util.ArrayList;

@Service
public class RegisteredUserService {

    @Autowired
    private RegisteredUserRepository userRepository;

    public List<RegisteredUser> getAllUsers() {
        return userRepository.findAll();
    }

    public List<String> getAllUsernames(){
        List<RegisteredUser> users = userRepository.findAll();
        List<String> usernames = new ArrayList<>();

        for(RegisteredUser user : users){
            usernames.add(user.getUsername());
        }
        return usernames;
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
    	
    	RegisteredUser user = new RegisteredUser(username, password, role);
        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
