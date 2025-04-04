package com.oaxaca.services;

import com.oaxaca.models.MenuSubCategory;
import com.oaxaca.repositories.MenuSubCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service class responsible for managing menu subcategory operations.
 * It provides functionality to fetch, add, update, and delete menu subcategories.
 */
@Service
public class MenuSubCategoryService {

    @Autowired
    private MenuSubCategoryRepository menuSubCategoryRepository;

    /**
     * Retrieves all menu subcategories from the database.
     * 
     * @return a list of all menu subcategories
     */
    public List<MenuSubCategory> getAllMenuSubCategories() {
        return menuSubCategoryRepository.findAll();
    }

    /**
     * Retrieves a menu subcategory by its ID.
     * 
     * @param id the ID of the menu subcategory to retrieve
     * @return an Optional containing the menu subcategory if found, or empty if not found
     */
    public Optional<MenuSubCategory> getMenuSubCategoryById(int id) {
        return menuSubCategoryRepository.findById(id);
    }

    /**
     * Adds a new menu subcategory to the database.
     * 
     * @param menuSubCategory the menu subcategory to add
     * @return the added menu subcategory
     */
    public MenuSubCategory addMenuSubCategory(MenuSubCategory menuSubCategory) {
        return menuSubCategoryRepository.save(menuSubCategory);
    }

    /**
     * Deletes a menu subcategory from the database by its ID.
     * 
     * @param id the ID of the menu subcategory to delete
     */
    public void deleteMenuSubCategory(int id) {
        menuSubCategoryRepository.deleteById(id);
    }
}