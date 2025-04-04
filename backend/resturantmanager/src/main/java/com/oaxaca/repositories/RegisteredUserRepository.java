package com.oaxaca.repositories;

import com.oaxaca.models.RegisteredUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

/**
 * Repository interface for performing CRUD operations on RegisteredUser entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the RegisteredUser entity.
 * Additionally, it includes a custom query method for finding a RegisteredUser by their username.
 */
@Repository
public interface RegisteredUserRepository extends JpaRepository<RegisteredUser, Long> {

    /**
     * Finds a RegisteredUser entity by their username.
     * 
     * @param username the username of the RegisteredUser to find
     * @return an Optional containing the RegisteredUser entity, if present
     */
    Optional<RegisteredUser> findByUsername(String username);
}