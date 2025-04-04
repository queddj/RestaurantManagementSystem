package com.oaxaca.repositories;

import com.oaxaca.models.MenuSubCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for performing CRUD operations on MenuSubCategory entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the MenuSubCategory entity.
 */
@Repository
public interface MenuSubCategoryRepository extends JpaRepository<MenuSubCategory, Integer> {
}
