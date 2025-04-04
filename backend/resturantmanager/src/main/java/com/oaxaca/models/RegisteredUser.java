package com.oaxaca.models;

import jakarta.persistence.*;

/**
 * Represents a registered user in the system.
 * This class contains the user's credentials and role information.
 */
@Entity
@Table(name = "registeredUsers")
public class RegisteredUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @OneToOne(mappedBy = "registeredUser", cascade = CascadeType.ALL)
    private KitchenStaff kitchenStaff;

    /**
     * Default constructor.
     */
    public RegisteredUser() {}

    /**
     * Constructs a new RegisteredUser with the specified username, password, and role.
     *
     * @param username the username of the user.
     * @param password the password of the user.
     * @param role the role of the user.
     */
    public RegisteredUser(String username, String password, Role role) {
        this.username = username;
        this.password = password;
        this.role = role;
    }

    /**
     * Gets the unique identifier of the registered user.
     *
     * @return the ID of the registered user.
     */
    public Long getId() {
        return id;
    }

    /**
     * Gets the username of the registered user.
     *
     * @return the username of the registered user.
     */
    public String getUsername() {
        return username;
    }

    /**
     * Sets the username of the registered user.
     *
     * @param username the new username of the registered user.
     */
    public void setUsername(String username) {
        this.username = username;
    }

    /**
     * Gets the password of the registered user.
     *
     * @return the password of the registered user.
     */
    public String getPassword() {
        return password;
    }

    /**
     * Sets the password of the registered user.
     *
     * @param password the new password of the registered user.
     */
    public void setPassword(String password) {
        this.password = password;
    }

    /**
     * Gets the role of the registered user.
     *
     * @return the role of the registered user.
     */
    public Role getRole() {
        return role;
    }

    /**
     * Sets the role of the registered user.
     *
     * @param role the new role of the registered user.
     */
    public void setRole(Role role) {
        this.role = role;
    }
}
