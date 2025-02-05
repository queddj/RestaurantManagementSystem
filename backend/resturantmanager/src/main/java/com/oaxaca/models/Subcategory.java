package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "menu_sub_categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Subcategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int subcategoryID;

    private String name;
}
