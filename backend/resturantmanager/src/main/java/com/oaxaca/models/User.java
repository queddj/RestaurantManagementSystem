package com.oaxaca.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "users") // might have to remove this line when creating the sql for tables?
public class User {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long user_id;

  private String name;
  
  public User() {

  }

  public User(String name) {
    this.name = name;
  }
  
  

  public Long getUserId() {
    return user_id;
  }

  public String getName() {
    return name;
  }
}
