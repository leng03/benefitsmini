package com.yorksolutions.benefitsmini;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.*;

@Service
public class BenefitsminiService {
    private BenefitsminiRepository benefitsminiRepository;

    @Autowired
    public BenefitsminiService(@NonNull BenefitsminiRepository benefitsminiRepository) {
        this.benefitsminiRepository = benefitsminiRepository;
    }


    Boolean login(String username, String password) {
        var result = benefitsminiRepository.findByUsernameAndPassword(username, password);
        return result.isPresent();
    }

    public void register(String username, String password) {
        if (benefitsminiRepository.findByUsernameAndPassword(username, password).isPresent())
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Username already exists");

        benefitsminiRepository.save(new BenefitsTable(username, password));
    }
}
