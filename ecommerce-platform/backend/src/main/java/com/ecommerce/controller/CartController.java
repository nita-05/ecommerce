package com.ecommerce.controller;

import com.ecommerce.dto.CartDto;
import com.ecommerce.dto.CartItemDto;
import com.ecommerce.entity.CartItem;
import com.ecommerce.entity.Product;
import com.ecommerce.entity.User;
import com.ecommerce.repository.CartRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.service.UserDetailsServiceImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/cart")
@PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
public class CartController {
    
    @Autowired
    private CartRepository cartRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @GetMapping
    public ResponseEntity<CartDto> getCart(Authentication authentication) {
        UserDetailsServiceImpl.UserPrincipal userPrincipal = 
                (UserDetailsServiceImpl.UserPrincipal) authentication.getPrincipal();
        
        User user = userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Optional<com.ecommerce.entity.Cart> cartOptional = cartRepository.findByUserIdWithItems(user.getId());
        
        if (cartOptional.isPresent()) {
            com.ecommerce.entity.Cart cart = cartOptional.get();
            CartDto cartDto = convertToDto(cart);
            return ResponseEntity.ok(cartDto);
        } else {
            // Create new cart if doesn't exist
            com.ecommerce.entity.Cart newCart = new com.ecommerce.entity.Cart(user);
            com.ecommerce.entity.Cart savedCart = cartRepository.save(newCart);
            CartDto cartDto = convertToDto(savedCart);
            return ResponseEntity.ok(cartDto);
        }
    }
    
    @PostMapping("/add")
    public ResponseEntity<?> addToCart(
            @RequestParam Long productId,
            @RequestParam(defaultValue = "1") Integer quantity,
            Authentication authentication) {
        
        UserDetailsServiceImpl.UserPrincipal userPrincipal = 
                (UserDetailsServiceImpl.UserPrincipal) authentication.getPrincipal();
        
        User user = userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        if (!product.isInStock() || !product.hasStock(quantity)) {
            return ResponseEntity.badRequest().body("Product is out of stock or insufficient quantity");
        }
        
        Optional<com.ecommerce.entity.Cart> cartOptional = cartRepository.findByUser(user);
        
        com.ecommerce.entity.Cart cart;
        if (cartOptional.isPresent()) {
            cart = cartOptional.get();
        } else {
            cart = new com.ecommerce.entity.Cart(user);
            cart = cartRepository.save(cart);
        }
        
        cart.addItem(product, quantity);
        cartRepository.save(cart);
        
        return ResponseEntity.ok("Item added to cart successfully");
    }
    
    @PutMapping("/update")
    public ResponseEntity<?> updateCartItem(
            @RequestParam Long productId,
            @RequestParam Integer quantity,
            Authentication authentication) {
        
        UserDetailsServiceImpl.UserPrincipal userPrincipal = 
                (UserDetailsServiceImpl.UserPrincipal) authentication.getPrincipal();
        
        User user = userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        com.ecommerce.entity.Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        
        cart.updateItemQuantity(productRepository.findById(productId).orElse(null), quantity);
        cartRepository.save(cart);
        
        return ResponseEntity.ok("Cart updated successfully");
    }
    
    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<?> removeFromCart(
            @PathVariable Long productId,
            Authentication authentication) {
        
        UserDetailsServiceImpl.UserPrincipal userPrincipal = 
                (UserDetailsServiceImpl.UserPrincipal) authentication.getPrincipal();
        
        User user = userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        com.ecommerce.entity.Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        cart.removeItem(product);
        cartRepository.save(cart);
        
        return ResponseEntity.ok("Item removed from cart successfully");
    }
    
    @DeleteMapping("/clear")
    public ResponseEntity<?> clearCart(Authentication authentication) {
        UserDetailsServiceImpl.UserPrincipal userPrincipal = 
                (UserDetailsServiceImpl.UserPrincipal) authentication.getPrincipal();
        
        User user = userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        com.ecommerce.entity.Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        
        cart.clear();
        cartRepository.save(cart);
        
        return ResponseEntity.ok("Cart cleared successfully");
    }
    
    private CartDto convertToDto(com.ecommerce.entity.Cart cart) {
        List<CartItemDto> itemDtos = cart.getCartItems().stream()
                .map(this::convertItemToDto)
                .collect(Collectors.toList());
        
        CartDto dto = new CartDto();
        dto.setId(cart.getId());
        dto.setUserId(cart.getUser().getId());
        dto.setItems(itemDtos);
        dto.setTotalItems(cart.getTotalItems());
        dto.setTotalPrice(cart.getTotalPrice());
        dto.setCreatedAt(cart.getCreatedAt());
        dto.setUpdatedAt(cart.getUpdatedAt());
        
        return dto;
    }
    
    private CartItemDto convertItemToDto(CartItem cartItem) {
        CartItemDto dto = new CartItemDto();
        dto.setId(cartItem.getId());
        dto.setProductId(cartItem.getProduct().getId());
        dto.setProductName(cartItem.getProductName());
        dto.setProductImageUrl(cartItem.getProduct().getImageUrl());
        dto.setProductPrice(cartItem.getProductPrice());
        dto.setQuantity(cartItem.getQuantity());
        dto.setSubtotal(cartItem.getSubtotal());
        
        return dto;
    }
}
