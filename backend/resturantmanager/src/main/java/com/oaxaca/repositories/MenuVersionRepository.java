package com.oaxaca.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.oaxaca.models.MenuVersion;

/**
 * Repository interface for performing CRUD operations on MenuVersion entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the MenuVersion entity.
 */
public interface MenuVersionRepository extends JpaRepository<MenuVersion, Long> {
}
