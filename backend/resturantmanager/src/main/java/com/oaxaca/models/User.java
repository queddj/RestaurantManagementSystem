package com.oaxaca.models;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String flag = "ACTIVE";


    @Column(nullable = false)
    private String role = "CUSTOMER";  // Default role


    public User() {}

    public User(String name, String flag, String role) {
        this.name = name;
        this.flag = flag;
        this.role = role;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getFlag() {
        return flag;
    }

    public String getRole() {
        return role;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setFlag(String flag) {
        this.flag = flag;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
