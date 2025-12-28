package com.meteo.history.config;

import org.springframework.context.annotation.Configuration;

import jakarta.annotation.PostConstruct;
import java.io.File;

@Configuration
public class DatabaseConfig {
    
    @PostConstruct
    public void init() {
        // Ensure data directory exists
        File dataDir = new File("./history-service/data");
        if (!dataDir.exists()) {
            dataDir.mkdirs();
            System.out.println("Created data directory: " + dataDir.getAbsolutePath());
        }
    }
}

