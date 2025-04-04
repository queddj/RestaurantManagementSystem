package com.oaxaca.repositories;

import com.oaxaca.models.User;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for performing CRUD operations on User entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the User entity.
 * Additionally, it includes a custom query method for finding users by their role.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Finds all User entities by their role.
     * 
     * @param role the role of the users to find
     * @return a list of User entities with the specified role
     */
    List<User> findByRole(String role);
}