package com.meteo.history.repository;

import com.meteo.history.model.WeatherHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WeatherHistoryRepository extends JpaRepository<WeatherHistory, Long> {
    List<WeatherHistory> findByCityOrderByRecordedAtDesc(String city);
    
    @Query("SELECT h FROM WeatherHistory h ORDER BY h.recordedAt DESC")
    List<WeatherHistory> findAllOrderByRecordedAtDesc();
}

