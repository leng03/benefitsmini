package com.yorksolutions.benefitsmini;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@RestController
@RequestMapping("/")
public class BenefitsminiController {

    private final BenefitsminiRepository benefitsminiRepository;

    @Autowired
    public BenefitsminiController(@NonNull BenefitsminiRepository benefitsminiRepository) {
        this.benefitsminiRepository = benefitsminiRepository;
    }

    @GetMapping("/")
    String echo(@RequestParam String input) {
        return input;
    }

    @GetMapping("/login")
    UUID login(@RequestParam String username, @RequestParam String password) {
        var result = benefitsminiRepository.findByUsernameAndPassword(username, password);
        if (result.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password");
        }
        return UUID.randomUUID();
    }

}
