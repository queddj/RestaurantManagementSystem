package com.oaxaca.models;

import jakarta.persistence.*;

/**
 * Represents a user in the system.
 * This class stores the user's basic information, including their name, flag status, and role.
 */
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

    /**
     * Default constructor.
     */
    public User() {}

    /**
     * Constructs a new User with the specified name, flag, and role.
     *
     * @param name the name of the user.
     * @param flag the status of the user (e.g., "ACTIVE").
     * @param role the role of the user (e.g., "CUSTOMER").
     */
    public User(String name, String flag, String role) {
        this.name = name;
        this.flag = flag;
        this.role = role;
    }

    /**
     * Gets the unique identifier of the user.
     *
     * @return the ID of the user.
     */
    public Long getId() {
        return id;
    }

    /**
     * Gets the name of the user.
     *
     * @return the name of the user.
     */
    public String getName() {
        return name;
    }

    /**
     * Gets the flag status of the user.
     *
     * @return the flag status (e.g., "ACTIVE").
     */
    public String getFlag() {
        return flag;
    }

    /**
     * Gets the role of the user.
     *
     * @return the role of the user (e.g., "CUSTOMER").
     */
    public String getRole() {
        return role;
    }

    /**
     * Sets the name of the user.
     *
     * @param name the new name of the user.
     */
    public void setName(String name) {
        this.name = name;
    }

    /**
     * Sets the flag status of the user.
     *
     * @param flag the new flag status (e.g., "ACTIVE").
     */
    public void setFlag(String flag) {
        this.flag = flag;
    }

    /**
     * Sets the role of the user.
     *
     * @param role the new role of the user (e.g., "CUSTOMER").
     */
    public void setRole(String role) {
        this.role = role;
    }
}
