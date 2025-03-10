package com.oaxaca.repositories;

import com.oaxaca.models.OrderTime;
import com.oaxaca.models.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface OrderTimeRepository extends JpaRepository<OrderTime, Long> {
    Optional<OrderTime> findByOrder(Order order);
}
