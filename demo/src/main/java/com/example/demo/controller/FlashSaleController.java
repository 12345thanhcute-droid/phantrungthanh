package com.example.demo.controller;

import com.example.demo.entity.FlashSale;
import com.example.demo.entity.FlashSaleItem;
import com.example.demo.service.FlashSaleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/flash-sales")
@RequiredArgsConstructor
public class FlashSaleController {

    private final FlashSaleService flashSaleService;

    @GetMapping
    public ResponseEntity<List<FlashSale>> getAll() {
        return ResponseEntity.ok(flashSaleService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(flashSaleService.findById(id));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/active")
    public ResponseEntity<?> getActiveFlashSales() {
        return ResponseEntity.ok(flashSaleService.findActive());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<?> create(@RequestBody FlashSale fs) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(flashSaleService.create(fs));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody FlashSale fs) {
        try {
            return ResponseEntity.ok(flashSaleService.update(id, fs));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        try {
            flashSaleService.delete(id);
            return ResponseEntity.ok(Map.of("message", "Đã xoá Flash Sale ID = " + id));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{flashSaleId}/items")
    public ResponseEntity<?> getItems(@PathVariable Integer flashSaleId) {
        try {
            return ResponseEntity.ok(flashSaleService.getItems(flashSaleId));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/{flashSaleId}/items")
    public ResponseEntity<?> addItem(
            @PathVariable Integer flashSaleId,
            @RequestParam Integer productId,
            @RequestParam double discountPercent,
            @RequestParam int quantity) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(flashSaleService.addItem(flashSaleId, productId, discountPercent, quantity));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/items/{itemId}")
    public ResponseEntity<?> updateItem(
            @PathVariable Integer itemId,
            @RequestParam(required = false) Integer newProductId,
            @RequestParam double discountPercent,
            @RequestParam int quantity) {
        try {
            return ResponseEntity.ok(flashSaleService.updateItem(itemId, newProductId, discountPercent, quantity));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<?> removeItem(@PathVariable Integer itemId) {
        try {
            flashSaleService.removeItem(itemId);
            return ResponseEntity.ok(Map.of("message", "Đã xoá sản phẩm khỏi Flash Sale"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}/active")
    public ResponseEntity<?> isActive(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(Map.of("active", flashSaleService.isActive(id)));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ API dành cho frontend Flash Sale
    @GetMapping("/products")
    public ResponseEntity<?> getAllFlashSaleProducts() {
        try {
            return ResponseEntity.ok(flashSaleService.getAllFlashSaleProducts());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/products/{productId}")
    public ResponseEntity<?> getFlashSaleProduct(@PathVariable Integer productId) {
        try {
            return ResponseEntity.ok(flashSaleService.getFlashSaleProductDetail(productId));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }
}
