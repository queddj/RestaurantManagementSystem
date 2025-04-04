package com.oaxaca.repositories;

import com.oaxaca.models.MenuCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for performing CRUD operations on MenuCategory entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the MenuCategory entity.
 */
@Repository
public interface MenuCategoryRepository extends JpaRepository<MenuCategory, Integer> {
}
