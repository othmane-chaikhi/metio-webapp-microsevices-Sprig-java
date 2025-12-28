package com.meteo.weather.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class OpenWeatherForecastResponse {
    @JsonProperty("list")
    private List<ForecastItem> list;
    
    @JsonProperty("city")
    private CityInfo city;
    
    public List<ForecastItem> getList() {
        return list;
    }
    
    public void setList(List<ForecastItem> list) {
        this.list = list;
    }
    
    public CityInfo getCity() {
        return city;
    }
    
    public void setCity(CityInfo city) {
        this.city = city;
    }
    
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ForecastItem {
        @JsonProperty("dt")
        private long timestamp;
        
        @JsonProperty("main")
        private MainInfo main;
        
        @JsonProperty("weather")
        private List<WeatherInfo> weather;
        
        @JsonProperty("dt_txt")
        private String dateText;
        
        public long getTimestamp() {
            return timestamp;
        }
        
        public void setTimestamp(long timestamp) {
            this.timestamp = timestamp;
        }
        
        public MainInfo getMain() {
            return main;
        }
        
        public void setMain(MainInfo main) {
            this.main = main;
        }
        
        public List<WeatherInfo> getWeather() {
            return weather;
        }
        
        public void setWeather(List<WeatherInfo> weather) {
            this.weather = weather;
        }
        
        public String getDateText() {
            return dateText;
        }
        
        public void setDateText(String dateText) {
            this.dateText = dateText;
        }
    }
    
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class MainInfo {
        @JsonProperty("temp_min")
        private double tempMin;
        
        @JsonProperty("temp_max")
        private double tempMax;
        
        @JsonProperty("humidity")
        private double humidity;
        
        public double getTempMin() {
            return tempMin;
        }
        
        public void setTempMin(double tempMin) {
            this.tempMin = tempMin;
        }
        
        public double getTempMax() {
            return tempMax;
        }
        
        public void setTempMax(double tempMax) {
            this.tempMax = tempMax;
        }
        
        public double getHumidity() {
            return humidity;
        }
        
        public void setHumidity(double humidity) {
            this.humidity = humidity;
        }
    }
    
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class WeatherInfo {
        @JsonProperty("main")
        private String main;
        
        @JsonProperty("description")
        private String description;
        
        public String getMain() {
            return main;
        }
        
        public void setMain(String main) {
            this.main = main;
        }
        
        public String getDescription() {
            return description;
        }
        
        public void setDescription(String description) {
            this.description = description;
        }
    }
    
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class CityInfo {
        @JsonProperty("name")
        private String name;
        
        public String getName() {
            return name;
        }
        
        public void setName(String name) {
            this.name = name;
        }
    }
}

