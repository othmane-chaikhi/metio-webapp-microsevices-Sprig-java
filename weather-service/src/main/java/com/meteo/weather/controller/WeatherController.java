package com.meteo.weather.controller;

import com.meteo.weather.model.ForecastData;
import com.meteo.weather.model.WeatherData;
import com.meteo.weather.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/weather")
public class WeatherController {
    
    @Autowired
    private WeatherService weatherService;
    
    @GetMapping("/{city}")
    public ResponseEntity<WeatherData> getWeather(@PathVariable("city") String city) {
        WeatherData weather = weatherService.getWeather(city);
        return ResponseEntity.ok(weather);
    }
    
    @GetMapping("/{city}/forecast")
    public ResponseEntity<List<ForecastData>> getForecast(@PathVariable("city") String city) {
        List<ForecastData> forecast = weatherService.getForecast(city);
        return ResponseEntity.ok(forecast);
    }
}

