package com.yorksolutions.benefitsmini;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

// repo is the query part/layer of spring
@Repository
public interface BenefitsminiRepository extends CrudRepository<BenefitsTable, Long> {
    Optional<BenefitsTable> findByUsernameAndPassword(String username, String password);
}
