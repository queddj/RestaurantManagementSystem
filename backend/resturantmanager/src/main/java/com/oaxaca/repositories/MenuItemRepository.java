package com.oaxaca.repositories;

import com.oaxaca.models.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for performing CRUD operations on MenuItem entities.
 * This interface extends JpaRepository, providing standard JPA operations for the MenuItem entity.
 */
@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Integer> {
}