package com.example.demo.services;

import com.example.demo.entity.RedeemCode;
import com.example.demo.entity.User;
import com.example.demo.repositories.RedeemCodeRepository;
import com.example.demo.repositories.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class WalletService {

    @Autowired
    private RedeemCodeRepository redeemCodeRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public User redeemCode(String username, String rawCode, BigDecimal amount) {
        if (rawCode == null || rawCode.isBlank()) {
            throw new IllegalArgumentException("Code required");
        }
        String code = rawCode.trim();
        if (code.length() != 6 || !code.chars().allMatch(Character::isDigit)) {
            throw new IllegalArgumentException("Code must be 6 digits");
        }

        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Amount must be greater than 0");
        }

        RedeemCode rc = redeemCodeRepository.findByCode(code)
                .orElseThrow(() -> new IllegalArgumentException("Invalid code"));

        if (rc.getBalance().compareTo(amount) < 0) {
            throw new IllegalArgumentException("Insufficient balance on card");
        }

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));

        // Subtract from card balance
        rc.setBalance(rc.getBalance().subtract(amount));
        redeemCodeRepository.save(rc);

        // Add to user balance
        user.setBalance(user.getBalance().add(amount));
        return userRepository.save(user);
    }
}
