package com.example.demo.repository;

import com.example.demo.entity.FlashSale;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FlashSaleRepository extends JpaRepository<FlashSale, Integer> {
    boolean existsByName(String name); 
     List<FlashSale> findByActiveTrue(); 
}
