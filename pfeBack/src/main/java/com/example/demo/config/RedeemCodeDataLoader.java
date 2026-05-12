package com.example.demo.config;

import com.example.demo.entity.RedeemCode;
import com.example.demo.repositories.RedeemCodeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

/**
 * Seeds redeem codes if the table is empty.
 * Note: Codes should be inserted via SQL scripts.
 */
@Component
public class RedeemCodeDataLoader implements CommandLineRunner {

    @Autowired
    private RedeemCodeRepository redeemCodeRepository;

    @Override
    public void run(String... args) {
        // Data loader disabled - codes should be inserted via SQL
        System.out.println("RedeemCodeDataLoader: Codes should be inserted via SQL scripts");
    }
}
