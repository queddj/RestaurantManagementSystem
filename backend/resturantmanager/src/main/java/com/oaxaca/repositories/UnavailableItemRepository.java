package com.oaxaca.repositories;

import com.oaxaca.models.UnavailableItem;
import com.oaxaca.models.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UnavailableItemRepository extends JpaRepository<UnavailableItem, Long> {
    boolean existsByMenuItem(MenuItem menuItem);
 
    void deleteByMenuItem_MenuID(int menuID);

    List<UnavailableItem> findAll();
}
