package com.meteo.history.service;

import com.meteo.history.client.CityServiceClient;
import com.meteo.history.client.WeatherServiceClient;
import com.meteo.history.model.WeatherData;
import com.meteo.history.model.WeatherHistory;
import com.meteo.history.repository.WeatherHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class HistoryService {
    
    @Autowired
    private WeatherHistoryRepository historyRepository;
    
    @Autowired
    private WeatherServiceClient weatherServiceClient;
    
    @Autowired
    private CityServiceClient cityServiceClient;
    
    @Scheduled(fixedRate = 30000) // Every 30 seconds
    public void collectWeatherData() {
        try {
            // Get all cities from city service dynamically
            List<Map<String, Object>> cities = cityServiceClient.getAllCities();
            
            if (cities == null || cities.isEmpty()) {
                System.out.println("No cities found in city service, skipping history collection");
                return;
            }
            
            for (Map<String, Object> city : cities) {
                try {
                    String cityName = (String) city.get("name");
                    if (cityName == null || cityName.trim().isEmpty()) {
                        continue;
                    }
                    
                    WeatherData weather = weatherServiceClient.getWeather(cityName);
                    WeatherHistory history = new WeatherHistory(
                        weather.getCity(),
                        weather.getTemperature(),
                        weather.getHumidity(),
                        weather.getCondition()
                    );
                    historyRepository.save(history);
                    System.out.println("Saved weather history for " + cityName);
                } catch (Exception e) {
                    System.err.println("Error collecting weather for " + city.get("name") + ": " + e.getMessage());
                }
            }
        } catch (Exception e) {
            System.err.println("Error fetching cities from city service: " + e.getMessage());
        }
    }
    
    public List<WeatherHistory> getHistoryByCity(String city) {
        return historyRepository.findByCityOrderByRecordedAtDesc(city);
    }
    
    public List<WeatherHistory> getAllHistory() {
        return historyRepository.findAllOrderByRecordedAtDesc();
    }
}

