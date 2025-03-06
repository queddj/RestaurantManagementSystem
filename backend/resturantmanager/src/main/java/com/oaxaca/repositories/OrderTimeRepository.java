package com.oaxaca.repositories;

import com.oaxaca.models.OrderTime;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderTimeRepository extends JpaRepository<OrderTime, Long> {
}
