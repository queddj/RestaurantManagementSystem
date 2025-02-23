package com.oaxaca.models;

import jakarta.persistence.*;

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
    
    // @OneToOne(mappedBy = "RegisteredUser", cascade = CascadeType.ALL)
    // @OneToOne
    // @JoinColumn(name = "id")
    // private User user;
    
    @OneToOne(mappedBy = "registeredUser", cascade = CascadeType.ALL)
    private KitchenStaff kitchenStaff;

    

    public RegisteredUser() {}

    public RegisteredUser(String username, String password, Role role) {
        this.username = username;
        this.password = password;
        this.role = role;
    }

    public Long getId() {
        return id;
    }
    
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }
}
