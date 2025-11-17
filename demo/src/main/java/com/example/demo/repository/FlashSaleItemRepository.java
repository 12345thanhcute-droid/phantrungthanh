package com.example.demo.repository;

import com.example.demo.entity.FlashSaleItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface FlashSaleItemRepository extends JpaRepository<FlashSaleItem, Integer> {
    List<FlashSaleItem> findByFlashSaleId(Integer flashSaleId);
    Optional<FlashSaleItem> findByProduct_Id(Integer productId);
}
