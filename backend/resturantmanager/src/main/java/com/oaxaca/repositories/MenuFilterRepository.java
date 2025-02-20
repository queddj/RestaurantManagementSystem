package com.oaxaca.repositories;

import com.oaxaca.models.MenuFilter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MenuFilterRepository extends JpaRepository<MenuFilter, Boolean> {
}
