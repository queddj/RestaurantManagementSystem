package com.oaxaca.services;

import com.oaxaca.models.MenuCategory;
import com.oaxaca.repositories.MenuCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service class responsible for managing menu category operations.
 * It interacts with the MenuCategory repository to provide functionality such as fetching,
 * adding, and deleting menu categories.
 */
@Service
public class MenuCategoryService {

    @Autowired
    private MenuCategoryRepository menuCategoryRepository;

    /**
     * Retrieves all menu categories from the database.
     * 
     * @return a list of all menu categories
     */
    public List<MenuCategory> getAllMenuCategories() {
        return menuCategoryRepository.findAll();
    }

    /**
     * Retrieves a menu category by its ID.
     * 
     * @param id the ID of the menu category to retrieve
     * @return an Optional containing the menu category if found, or empty if not
     */
    public Optional<MenuCategory> getMenuCategoryById(int id) {
        return menuCategoryRepository.findById(id);
    }

    /**
     * Adds a new menu category to the database.
     * 
     * @param menuCategory the menu category to add
     * @return the added menu category
     */
    public MenuCategory addMenuCategory(MenuCategory menuCategory) {
        return menuCategoryRepository.save(menuCategory);
    }

    /**
     * Deletes a menu category from the database by its ID.
     * 
     * @param id the ID of the menu category to delete
     */
    public void deleteMenuCategory(int id) {
        menuCategoryRepository.deleteById(id);
    }
}