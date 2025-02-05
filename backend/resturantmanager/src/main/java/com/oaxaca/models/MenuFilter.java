package com.oaxaca.models;

import jakarta.persistence.*;

@Entity
@Table(name = "menu_categories")
public class MenuFilter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;
    private String categoryName;
    private String subCategoryName;
    private boolean vegan;
    private boolean vegetarian;
    private double price;

    public MenuFilter() {

    }

    public MenuFilter(String categoryName, String subCategoryName) {
        this.categoryName = categoryName;
        this.subCategoryName = subCategoryName;
    }

    public Long getId() {
        return id;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public String getSubCategoryName() {
        return subCategoryName;
    }

    public Boolean getVegan() {
        return vegan;
    }

    public Boolean getVegetarian() {
        return vegetarian;
    }

    public Double getPrice() {
        return price;
    }









}
