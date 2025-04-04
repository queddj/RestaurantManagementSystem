package com.oaxaca.controllers;

import com.oaxaca.models.MenuItem;
import com.oaxaca.models.UnavailableItem;
import com.oaxaca.services.MenuItemService;
import com.oaxaca.repositories.UnavailableItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.util.List;
import java.util.Optional;
import java.util.Map;

/**
 * REST Controller for managing menu items.
 * Provides endpoints for retrieving, adding, updating, deleting, and managing unavailable menu items.
 */
@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "http://localhost:3000")
public class MenuItemController {

    @Autowired
    private MenuItemService menuItemService;
    
    @Autowired
    private UnavailableItemRepository unavailableItemRepository;

    /**
     * Retrieves all menu items.
     *
     * @return a list of MenuItem objects
     */
    @GetMapping
    public List<MenuItem> getAllMenuItems() {
        return menuItemService.getAllMenuItems();
    }

    /**
     * Retrieves a menu item by its ID.
     *
     * @param id id of the menu item
     * @return an optional object containing the MenuItem if found,
     *         or an empty Optional if not found
     */
    @GetMapping("/{id}")
    public Optional<MenuItem> getMenuItemById(@PathVariable int id) {
        return menuItemService.getMenuItemById(id);
    }

    /**
     * Retrieves all unavailable menu items.
     *
     * @return a list of UnavailableItem objects
     */
    @GetMapping("/unavailable-items")
    public List<UnavailableItem> getUnavailableItems() {
        return unavailableItemRepository.findAll();
    }

    /**
     * Adds a new menu item.
     *
     * @param menuItem the menu item to be added
     * @return the created MenuItem object
     */
    @PostMapping
    public MenuItem addMenuItem(@RequestBody MenuItem menuItem) {
        return menuItemService.addMenuItem(menuItem);
    }

    /**
     * Updates an existing menu item.
     *
     * @param id the id of the menu item to update
     * @param updates a map containing the fields to update and their data
     * @return a responseEntity containing the updated MenuItem if successful,
     *         or a 404 Not Found response if the menu item does not exist
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateMenuItem(@PathVariable int id, @RequestBody Map<String, Object> updates) {
        try {
            MenuItem updatedMenuItem = menuItemService.updateMenuItem(id, updates);
            return ResponseEntity.ok(updatedMenuItem);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Menu item not found");
        }
    }

    /**
     * Deletes a menu item by its ID.
     *
     * @param id id of the menu item to delete
     */
    @DeleteMapping("/{id}")
    public void deleteMenuItem(@PathVariable int id) {
        menuItemService.deleteMenuItem(id);
    }

    /**
     * Marks a menu item as unavailable.
     *
     * @param body a map containing the "menuID" of the item to mark as unavailable
     */
    @PostMapping("/unavailable-items")
    public void markAsUnavailable(@RequestBody Map<String, Integer> body) {
        int menuID = body.get("menuID");
        menuItemService.markAsUnavailable(menuID);
    }

    /**
     * Marks a menu item as available.
     *
     * @param body a map containing the "menuID" of the item to mark as available
     */
    @DeleteMapping("/unavailable-items")
    public void markAsAvailable(@RequestBody Map<String, Integer> body) {
        int menuID = body.get("menuID");
        menuItemService.markAsAvailable(menuID);
    }
}
