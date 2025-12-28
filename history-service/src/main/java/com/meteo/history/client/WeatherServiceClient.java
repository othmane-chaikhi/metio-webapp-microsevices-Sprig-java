package com.meteo.history.client;

import com.meteo.history.model.WeatherData;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "weather-service")
public interface WeatherServiceClient {
    
    @GetMapping("/weather/{city}")
    WeatherData getWeather(@PathVariable("city") String city);
}

