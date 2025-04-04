package com.oaxaca.services;

import com.oaxaca.models.MenuItem;
import com.oaxaca.models.UnavailableItem;
import com.oaxaca.repositories.UnavailableItemRepository;
import com.oaxaca.repositories.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.Map;

/**
 * Service class responsible for managing menu item operations.
 * It provides functionality to fetch, add, update, delete, and manage the availability
 * of menu items in the system.
 */
@Service
public class MenuItemService {

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private UnavailableItemRepository unavailableItemRepository;

    /**
     * Retrieves all menu items from the database.
     * 
     * @return a list of all menu items
     */
    public List<MenuItem> getAllMenuItems() {
        return menuItemRepository.findAll();
    }

    /**
     * Retrieves a menu item by its ID.
     * 
     * @param id the ID of the menu item to retrieve
     * @return an Optional containing the menu item if found, or empty if not found
     */
    public Optional<MenuItem> getMenuItemById(int id) {
        return menuItemRepository.findById(id);
    }

    /**
     * Adds a new menu item to the database.
     * 
     * @param menuItem the menu item to add
     * @return the added menu item
     */
    public MenuItem addMenuItem(MenuItem menuItem) {
        return menuItemRepository.save(menuItem);
    }

    /**
     * Updates an existing menu item with the specified updates.
     * 
     * @param id the ID of the menu item to update
     * @param updates a map containing the fields to be updated and their new values
     * @return the updated menu item
     * @throws RuntimeException if the menu item with the given ID is not found
     */
    public MenuItem updateMenuItem(int id, Map<String, Object> updates) {
        return menuItemRepository.findById(id)
            .map(existingItem -> {
                updates.forEach((key, value) -> {
                    switch (key) {
                        case "name":
                            existingItem.setName((String) value);
                            break;
                        case "price":
                            existingItem.setPrice(Float.parseFloat((value.toString())));
                            break;
                        case "description":
                            existingItem.setDescription((String) value);
                            break;
                    }
                });
                return menuItemRepository.save(existingItem);
            }).orElseThrow(() -> new RuntimeException("Menu item not found"));
    }

    /**
     * Deletes a menu item from the database.
     * 
     * @param id the ID of the menu item to delete
     */
    public void deleteMenuItem(int id) {
        menuItemRepository.deleteById(id);
    }

    /**
     * Marks a menu item as unavailable by adding it to the unavailable items list.
     * 
     * @param menuID the ID of the menu item to mark as unavailable
     * @throws IllegalStateException if the menu item is not found
     */
    @Transactional
    public void markAsUnavailable(int menuID) {
        MenuItem menuItem = menuItemRepository.findById(menuID).orElse(null);

        if (menuItem != null && !unavailableItemRepository.existsByMenuItem(menuItem)) {
            UnavailableItem unavailableItem = new UnavailableItem(menuItem);
            unavailableItemRepository.save(unavailableItem);
        } else {
            throw new IllegalStateException("Menu item not found with ID: " + menuID);
        }
    }

    /**
     * Marks a menu item as available by removing it from the unavailable items list.
     * 
     * @param menuID the ID of the menu item to mark as available
     */
    @Transactional
    public void markAsAvailable(int menuID) {
        unavailableItemRepository.deleteByMenuItem_MenuID(menuID);
    }
}