package com.oaxaca.repositories;

import com.oaxaca.models.UnavailableItem;
import com.oaxaca.models.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository interface for performing CRUD operations on UnavailableItem entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the UnavailableItem entity.
 * Additionally, it includes custom query methods for checking the existence of UnavailableItems by MenuItem,
 * deleting UnavailableItems by MenuItem ID, and fetching all UnavailableItems.
 */
@Repository
public interface UnavailableItemRepository extends JpaRepository<UnavailableItem, Long> {

    /**
     * Checks if an UnavailableItem exists for a given MenuItem.
     * 
     * @param menuItem the MenuItem to check for the existence of an UnavailableItem
     * @return true if the UnavailableItem exists, false otherwise
     */
    boolean existsByMenuItem(MenuItem menuItem);

    /**
     * Deletes UnavailableItems by the MenuItem's menuID.
     * 
     * @param menuID the ID of the MenuItem whose associated UnavailableItems are to be deleted
     */
    void deleteByMenuItem_MenuID(int menuID);

    /**
     * Finds and returns all UnavailableItem entities.
     * 
     * @return a list of all UnavailableItem entities
     */
    List<UnavailableItem> findAll();
}