package com.meteo.alert.controller;

import com.meteo.alert.model.Alert;
import com.meteo.alert.service.AlertService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/alerts")
public class AlertController {
    
    @Autowired
    private AlertService alertService;
    
    @GetMapping("/{city}")
    public ResponseEntity<List<Alert>> getAlerts(@PathVariable("city") String city) {
        List<Alert> alerts = alertService.getAlerts(city);
        return ResponseEntity.ok(alerts);
    }
}

