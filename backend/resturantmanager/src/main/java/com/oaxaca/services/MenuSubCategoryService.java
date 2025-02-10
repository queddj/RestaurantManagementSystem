package com.oaxaca.services;

import com.oaxaca.models.MenuSubCategory;
import com.oaxaca.repositories.MenuSubCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MenuSubCategoryService {

    @Autowired
    private MenuSubCategoryRepository menuSubCategoryRepository;

    public List<MenuSubCategory> getAllMenuSubCategories() {
        return menuSubCategoryRepository.findAll();
    }

    public Optional<MenuSubCategory> getMenuSubCategoryById(int id) {
        return menuSubCategoryRepository.findById(id);
    }

    public MenuSubCategory addMenuSubCategory(MenuSubCategory menuSubCategory) {
        return menuSubCategoryRepository.save(menuSubCategory);
    }

    public void deleteMenuSubCategory(int id) {
        menuSubCategoryRepository.deleteById(id);
    }
}
