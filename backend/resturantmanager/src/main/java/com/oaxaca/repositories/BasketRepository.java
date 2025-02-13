package com.oaxaca.repositories;

import com.oaxaca.models.Basket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BasketRepository extends JpaRepository<Basket, Integer> {
  Basket findByUserId(int userId);
}
