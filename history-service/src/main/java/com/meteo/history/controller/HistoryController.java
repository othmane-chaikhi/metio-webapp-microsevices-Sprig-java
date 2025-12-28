package com.meteo.history.controller;

import com.meteo.history.model.WeatherHistory;
import com.meteo.history.service.HistoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/history")
public class HistoryController {
    
    @Autowired
    private HistoryService historyService;
    
    @GetMapping("/{city}")
    public ResponseEntity<List<WeatherHistory>> getHistoryByCity(@PathVariable("city") String city) {
        List<WeatherHistory> history = historyService.getHistoryByCity(city);
        return ResponseEntity.ok(history);
    }
    
    @GetMapping
    public ResponseEntity<List<WeatherHistory>> getAllHistory() {
        List<WeatherHistory> history = historyService.getAllHistory();
        return ResponseEntity.ok(history);
    }
}

