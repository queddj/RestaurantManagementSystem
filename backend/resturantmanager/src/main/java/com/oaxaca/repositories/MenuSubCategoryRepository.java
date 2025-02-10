package com.oaxaca.repositories;

import com.oaxaca.models.MenuSubCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MenuSubCategoryRepository extends JpaRepository<MenuSubCategory, Integer> {
}
