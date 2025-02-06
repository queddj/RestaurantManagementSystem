package com.oaxaca.repositories;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.oaxaca.models.KitchenStaff;

@Repository
public interface KitchenStaffRepository extends JpaRepository<KitchenStaff, Long> {


}
