package com.meteo.weather.client;

import com.meteo.weather.model.OpenWeatherForecastResponse;
import com.meteo.weather.model.OpenWeatherResponse;
import org.springframework.stereotype.Component;

@Component
public class ExternalWeatherClientFallback implements ExternalWeatherClient {
    
    @Override
    public OpenWeatherResponse getWeather(String query, String apiKey, String units, String lang) {
        // Return null to trigger fallback in WeatherService
        // This allows WeatherService to generate realistic Morocco weather data
        return null;
    }
    
    @Override
    public OpenWeatherForecastResponse getForecast(String query, String apiKey, String units, String lang, int count) {
        // Return null to trigger fallback in WeatherService
        return null;
    }
}

