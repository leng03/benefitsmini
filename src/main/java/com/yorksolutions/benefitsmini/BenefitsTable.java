package com.yorksolutions.benefitsmini;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class BenefitsTable {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String username;
    private String password;

    public BenefitsTable(String username, String password) {
        this.username = username;
        this.password = password;
    }

    public BenefitsTable() {

    }
}
