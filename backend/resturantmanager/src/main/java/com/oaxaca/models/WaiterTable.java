// package com.oaxaca.models;

// import jakarta.persistence.*;
// import java.util.List;

// @Entity
// @Table(name = "waiter_table")
// public class WaiterTable {
    
//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;
//     private String name;

//     @ManyToMany
//     private List<TA> tables;

//     public Long getId() {
//         return id;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public String getName() {
//         return name;
//     }

//     public void setName(String name) {
//         this.name = name;
//     }

//     public List<Table> getTables() {
//         return tables;
//     }

//     public void setTables(List<Table> tables) {
//         this.tables = tables;
//     }
// }

