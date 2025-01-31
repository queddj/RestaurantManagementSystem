package com.oaxaca.resturantmanager.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users") //might have to remove this line when creating the sql for tables?
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;

    public User(){

    }

    public User(String name){ 
        this.name = name; 
    }

    public Long getId() {return id;}
    public String getName() {return name;}
}
