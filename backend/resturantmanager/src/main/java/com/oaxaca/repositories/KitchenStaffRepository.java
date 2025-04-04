package com.oaxaca.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.oaxaca.models.KitchenStaff;

/**
 * Repository interface for performing CRUD operations on KitchenStaff entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the KitchenStaff entity.
 */
@Repository
public interface KitchenStaffRepository extends JpaRepository<KitchenStaff, Long> {
}
