package com.oaxaca.repositories;

import com.oaxaca.models.MenuFilter;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MenuFilterRepository extends JpaRepository<MenuFilter, Long> {

    List<MenuFilter> findAllByPrice(double price);
    List<MenuFilter> findAllByVegan(Boolean vegan);
    List<MenuFilter> findAllByVegetarian(Boolean vegetarian);

}
