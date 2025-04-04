package com.oaxaca.controllers;

import com.oaxaca.models.MenuSubCategory;
import com.oaxaca.services.MenuSubCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * REST Controller for managing menu subcategories.
 * Provides endpoints for retrieving, creating, and deleting menu subcategories.
 */
@RestController
@RequestMapping("/api/menu-sub-categories")
@CrossOrigin(origins = "http://localhost:3000")
public class MenuSubCategoryController {

    @Autowired
    private MenuSubCategoryService menuSubCategoryService;

    /**
     * Retrieves all menu subcategories.
     *
     * @return a list of menu subcategories
     */
    @GetMapping
    public List<MenuSubCategory> getAllMenuSubCategories() {
        return menuSubCategoryService.getAllMenuSubCategories();
    }

    /**
     * Retrieves a menu subcategory by its ID.
     *
     * @param id id of the menu subcategory
     * @return an Optional containing the menu subcategory if found,
     *         or an empty Optional if not found
     */
    @GetMapping("/{id}")
    public Optional<MenuSubCategory> getMenuSubCategoryById(@PathVariable int id) {
        return menuSubCategoryService.getMenuSubCategoryById(id);
    }

    /**
     * Creates a new menu subcategory.
     *
     * @param menuSubCategory the menu subcategory to create
     * @return the created menu subcategory
     */
    @PostMapping
    public MenuSubCategory createMenuSubCategory(@RequestBody MenuSubCategory menuSubCategory) {
        return menuSubCategoryService.addMenuSubCategory(menuSubCategory);
    }

    /**
     * Deletes a menu subcategory by its ID.
     *
     * @param id id of the menu subcategory to delete
     */
    @DeleteMapping("/{id}")
    public void deleteMenuSubCategory(@PathVariable int id) {
        menuSubCategoryService.deleteMenuSubCategory(id);
    }
}
