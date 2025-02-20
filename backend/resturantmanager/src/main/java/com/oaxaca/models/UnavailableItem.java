package com.oaxaca.models;

import jakarta.persistence.*;

@Entity
@Table(name = "unavailable_items")
public class UnavailableItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "menuID", nullable = false)
    private MenuItem menuItem;

    public UnavailableItem() {}

    public UnavailableItem(MenuItem menuItem) {
        this.menuItem = menuItem;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public MenuItem getMenuItem() {
        return menuItem;
    }

    public void setMenuItem(MenuItem menuItem) {
        this.menuItem = menuItem;
    }
}
