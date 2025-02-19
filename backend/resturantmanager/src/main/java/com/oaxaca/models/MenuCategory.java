package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "menu_categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MenuCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int categoryID;

    @Column(name = "category_name")
    private String categoryName;

    private String description;

    // @Column(name = "name")
    // private String name;

   // private double price;
   // private String sub_category_name;
   // private boolean vegan;
   // private boolean vegetarian;
}

