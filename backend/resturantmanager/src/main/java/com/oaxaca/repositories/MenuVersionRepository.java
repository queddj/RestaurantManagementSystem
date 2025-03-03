package com.oaxaca.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.oaxaca.models.MenuVersion;

public interface MenuVersionRepository extends JpaRepository<MenuVersion, Long> {
}