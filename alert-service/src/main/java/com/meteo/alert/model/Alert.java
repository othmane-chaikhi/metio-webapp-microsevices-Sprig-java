package com.meteo.alert.model;

public class Alert {
    private String type;
    private String message;
    private String city;
    
    public Alert() {}
    
    public Alert(String type, String message, String city) {
        this.type = type;
        this.message = message;
        this.city = city;
    }
    
    public String getType() {
        return type;
    }
    
    public void setType(String type) {
        this.type = type;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public String getCity() {
        return city;
    }
    
    public void setCity(String city) {
        this.city = city;
    }
}

