package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "menu_sub_categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MenuSubCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int subcategoryID;

    // @Column(name = "subcategoryName")
    private String subcategoryName;

    // @Column(name = "name")
    // private String name;

    @ManyToOne
    @JoinColumn(name = "categoryID")
    private MenuCategory category;
}
