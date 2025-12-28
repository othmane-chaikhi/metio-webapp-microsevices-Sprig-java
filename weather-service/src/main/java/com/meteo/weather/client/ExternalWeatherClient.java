package com.meteo.weather.client;

import com.meteo.weather.model.OpenWeatherForecastResponse;
import com.meteo.weather.model.OpenWeatherResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "external-weather-api", url = "https://api.openweathermap.org/data/2.5", fallback = ExternalWeatherClientFallback.class)
public interface ExternalWeatherClient {
    
    @GetMapping("/weather")
    OpenWeatherResponse getWeather(
        @RequestParam("q") String query,
        @RequestParam("appid") String apiKey,
        @RequestParam(value = "units", defaultValue = "metric") String units,
        @RequestParam(value = "lang", defaultValue = "fr") String lang
    );
    
    @GetMapping("/forecast")
    OpenWeatherForecastResponse getForecast(
        @RequestParam("q") String query,
        @RequestParam("appid") String apiKey,
        @RequestParam(value = "units", defaultValue = "metric") String units,
        @RequestParam(value = "lang", defaultValue = "fr") String lang,
        @RequestParam(value = "cnt", defaultValue = "40") int count
    );
}

