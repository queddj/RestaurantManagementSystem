package com.oaxaca.controllers;

import com.oaxaca.models.MenuCategory;
import com.oaxaca.services.MenuCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * REST Controller for managing menu categories.
 * Provides endpoints for retrieving, creating, and deleting menu categories.
 */
@RestController
@RequestMapping("/api/menu-categories")
@CrossOrigin(origins = "http://localhost:3000")
public class MenuCategoryController {

    @Autowired
    private MenuCategoryService menuCategoryService;

    /**
     * Retrieves all menu categories.
     *
     * @return a list of MenuCategory objects
     */
    @GetMapping
    public List<MenuCategory> getAllMenuCategories() {
        System.out.println("Fetched categories: " + menuCategoryService.getAllMenuCategories());
        return menuCategoryService.getAllMenuCategories();
    }

    /**
     * Retrieves a menu category by its ID.
     *
     * @param id id of the menu category
     * @return an Optional object containing the MenuCategory if found,
     *         or an empty Optional if not found
     */
    @GetMapping("/{id}")
    public Optional<MenuCategory> getMenuCategoryById(@PathVariable int id) {
        return menuCategoryService.getMenuCategoryById(id);
    }

    /**
     * Creates a new menu category.
     *
     * @param menuCategory the menu category to create
     * @return the created MenuCategory object
     */
    @PostMapping
    public MenuCategory createMenuCategory(@RequestBody MenuCategory menuCategory) {
        return menuCategoryService.addMenuCategory(menuCategory);
    }

    /**
     * Deletes a menu category by its ID.
     *
     * @param id id of the menu category to delete
     */
    @DeleteMapping("/{id}")
    public void deleteMenuCategory(@PathVariable int id) {
        menuCategoryService.deleteMenuCategory(id);
    }
}