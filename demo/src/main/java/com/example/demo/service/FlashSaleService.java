package com.example.demo.service;

import com.example.demo.entity.FlashSale;
import com.example.demo.entity.FlashSaleItem;
import com.example.demo.entity.Product;
import com.example.demo.repository.FlashSaleItemRepository;
import com.example.demo.repository.FlashSaleRepository;
import com.example.demo.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FlashSaleService {

    private final FlashSaleRepository flashSaleRepo;
    private final FlashSaleItemRepository flashSaleItemRepo;
    private final ProductRepository productRepo;

    // ✅ Lấy tất cả chương trình Flash Sale
    public List<FlashSale> findAll() {
        return flashSaleRepo.findAll();
    }

    // ✅ Lấy 1 chương trình theo ID
    public FlashSale findById(Integer id) {
        return flashSaleRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy Flash Sale có ID = " + id));
    }

    // ✅ Tạo mới chương trình Flash Sale
    public FlashSale create(FlashSale fs) {
        if (flashSaleRepo.existsByName(fs.getName())) {
            throw new RuntimeException("Chương trình '" + fs.getName() + "' đã tồn tại!");
        }

        if (fs.getStartTime() == null || fs.getEndTime() == null) {
            throw new RuntimeException("Vui lòng nhập thời gian bắt đầu và kết thúc!");
        }

        if (fs.getEndTime().isBefore(fs.getStartTime())) {
            throw new RuntimeException("Thời gian kết thúc phải sau thời gian bắt đầu!");
        }

        if (fs.getTitle() == null || fs.getTitle().isBlank()) {
            fs.setTitle(fs.getName());
        }

        fs.setActive(true);
        return flashSaleRepo.save(fs);
    }

    // ✅ Cập nhật chương trình Flash Sale
    public FlashSale update(Integer id, FlashSale fs) {
        FlashSale existing = findById(id);

        if (!existing.getName().equalsIgnoreCase(fs.getName())
                && flashSaleRepo.existsByName(fs.getName())) {
            throw new RuntimeException("Tên chương trình '" + fs.getName() + "' đã tồn tại!");
        }

        existing.setName(fs.getName());
        existing.setTitle(fs.getTitle() != null ? fs.getTitle() : existing.getTitle());
        existing.setStartTime(fs.getStartTime());
        existing.setEndTime(fs.getEndTime());
        existing.setActive(fs.isActive());

        return flashSaleRepo.save(existing);
    }

    // ✅ Xóa 1 chương trình (xoá luôn items)
    public void delete(Integer id) {
        FlashSale fs = flashSaleRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy Flash Sale có ID = " + id));

        flashSaleRepo.delete(fs);
    }

    // ✅ Kiểm tra chương trình đang hoạt động
    public boolean isActive(Integer id) {
        FlashSale fs = findById(id);
        LocalDateTime now = LocalDateTime.now();
        return fs.isActive() && now.isAfter(fs.getStartTime()) && now.isBefore(fs.getEndTime());
    }

    // ✅ Lấy danh sách sản phẩm trong 1 Flash Sale
    public List<FlashSaleItem> getItems(Integer flashSaleId) {
        findById(flashSaleId);
        return flashSaleItemRepo.findByFlashSaleId(flashSaleId);
    }

    // ✅ Thêm sản phẩm vào Flash Sale
    public FlashSaleItem addItem(Integer flashSaleId, Integer productId, double discountPercent, int quantity) {
        FlashSale fs = findById(flashSaleId);
        Product p = productRepo.findById(productId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm có ID = " + productId));

        boolean exists = flashSaleItemRepo.findByFlashSaleId(flashSaleId)
                .stream()
                .anyMatch(item -> item.getProduct().getId().equals(productId));

        if (exists) throw new RuntimeException("Sản phẩm này đã tồn tại trong Flash Sale!");

        FlashSaleItem item = new FlashSaleItem();
        item.setFlashSale(fs);
        item.setProduct(p);
        item.setDiscountPercent(discountPercent);
        item.setQuantity(quantity);

        return flashSaleItemRepo.save(item);
    }

    // ✅ Cập nhật thông tin sản phẩm trong Flash Sale
    public FlashSaleItem updateItem(Integer itemId, Integer newProductId, double discountPercent, int quantity) {
        FlashSaleItem item = flashSaleItemRepo.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm trong Flash Sale (ID = " + itemId + ")"));

        if (newProductId != null && !newProductId.equals(item.getProduct().getId())) {
            Product newProduct = productRepo.findById(newProductId)
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm ID = " + newProductId));
            item.setProduct(newProduct);
        }

        item.setDiscountPercent(discountPercent);
        item.setQuantity(quantity);
        return flashSaleItemRepo.save(item);
    }

    // ✅ Xóa sản phẩm ra khỏi Flash Sale
    public void removeItem(Integer itemId) {
        if (!flashSaleItemRepo.existsById(itemId)) {
            throw new RuntimeException("Không tìm thấy sản phẩm trong Flash Sale (ID item = " + itemId + ")");
        }
        flashSaleItemRepo.deleteById(itemId);
    }

    // ✅ Lấy tất cả Flash Sale đang hoạt động
    public List<FlashSale> findActive() {
        LocalDateTime now = LocalDateTime.now();
        return flashSaleRepo.findAll().stream()
                .filter(fs -> fs.isActive() && now.isAfter(fs.getStartTime()) && now.isBefore(fs.getEndTime()))
                .collect(Collectors.toList());
    }

    // ✅ Lấy tất cả sản phẩm trong Flash Sale đang hoạt động
    public List<Product> getAllFlashSaleProducts() {
        List<FlashSale> activeSales = findActive();
        if (activeSales.isEmpty()) throw new RuntimeException("⏸️ Không có Flash Sale nào đang hoạt động!");

        List<Integer> activeIds = activeSales.stream().map(FlashSale::getId).toList();

        return flashSaleItemRepo.findAll().stream()
                .filter(i -> activeIds.contains(i.getFlashSale().getId()))
                .map(item -> {
                    Product p = item.getProduct();
                    double discountPrice = p.getPrice() * (1 - item.getDiscountPercent() / 100);
                    p.setIsFlashSale(true);
                    p.setDiscountPercent(item.getDiscountPercent());
                    p.setDiscountPrice(discountPrice);
                    return p;
                })
                .collect(Collectors.toList());
    }

    // ✅ Lấy chi tiết sản phẩm trong Flash Sale đang hoạt động
    public Product getFlashSaleProductDetail(Integer productId) {
        LocalDateTime now = LocalDateTime.now();
        List<FlashSale> activeSales = findActive();

        FlashSaleItem item = flashSaleItemRepo.findAll().stream()
                .filter(i -> i.getProduct().getId().equals(productId)
                        && activeSales.stream().anyMatch(fs -> fs.getId().equals(i.getFlashSale().getId())))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("❌ Sản phẩm này không nằm trong Flash Sale đang hoạt động!"));

        Product p = item.getProduct();
        double discountPrice = p.getPrice() * (1 - item.getDiscountPercent() / 100);

        p.setIsFlashSale(true);
        p.setDiscountPercent(item.getDiscountPercent());
        p.setDiscountPrice(discountPrice);
        return p;
    }
}
