package com.meteo.history.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;
import java.util.Map;

@FeignClient(name = "city-service")
public interface CityServiceClient {
    
    @GetMapping("/cities")
    List<Map<String, Object>> getAllCities();
}

