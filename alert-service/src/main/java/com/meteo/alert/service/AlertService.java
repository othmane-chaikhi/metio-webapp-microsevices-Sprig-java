package com.meteo.alert.service;

import com.meteo.alert.client.WeatherServiceClient;
import com.meteo.alert.model.Alert;
import com.meteo.alert.model.WeatherData;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AlertService {
    
    @Autowired
    private WeatherServiceClient weatherServiceClient;
    
    public List<Alert> getAlerts(String city) {
        List<Alert> alerts = new ArrayList<>();
        
        try {
            WeatherData weather = weatherServiceClient.getWeather(city);
            
            // Rule 1: Heat alert (temp > 35°C)
            if (weather.getTemperature() > 35) {
                alerts.add(new Alert("chaleur", 
                    "Alerte canicule: Température élevée (" + weather.getTemperature() + "°C)", 
                    city));
            }
            
            // Rule 2: Cold alert (temp < 5°C)
            if (weather.getTemperature() < 5) {
                alerts.add(new Alert("froid", 
                    "Alerte froid: Température basse (" + weather.getTemperature() + "°C)", 
                    city));
            }
            
            // Rule 3: Rain alert (condition = "Rain" or "Pluie")
            if ("Pluie".equals(weather.getCondition()) || "Rain".equals(weather.getCondition())) {
                alerts.add(new Alert("pluie", 
                    "Alerte pluie: Conditions pluvieuses détectées", 
                    city));
            }
            
        } catch (Exception e) {
            alerts.add(new Alert("erreur", 
                "Impossible de récupérer les données météo: " + e.getMessage(), 
                city));
        }
        
        return alerts;
    }
}

