package com.oaxaca.services;

import com.oaxaca.models.User;
import com.oaxaca.repositories.UserRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class UserService {
  private final UserRepository userRepository;

  public UserService(UserRepository userRepository) {
    this.userRepository = userRepository;
  }

  public List<User> getAllCustomers() {
    return userRepository.findAll();
  }

  public User saveCustomer(User user) {
    return userRepository.save(user);
  }

  public User getCustomerById(Long id) {
    return userRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Customer not found"));
  }

  public void deleteCustomer(Long id) {
    userRepository.deleteById(id);
  }
}
