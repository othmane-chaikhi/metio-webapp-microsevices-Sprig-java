// API Base URL
const API_BASE_URL = '/api';

// Global state
let cities = [];
let weatherData = {};
let alertsData = {};
let historyData = {};
let forecastData = {};
let refreshInterval = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    showSection('cities');
    fetchCities();
    startAutoRefresh();
});

// Navigation
function showSection(section) {
    // Hide all sections
    document.querySelectorAll('.section-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active', 'bg-blue-50', 'text-blue-600'));
    
    // Show selected section
    const sectionMap = {
        'cities': { section: 'cities-section', title: 'Villes', subtitle: 'Gérez vos villes marocaines' },
        'weather': { section: 'weather-section', title: 'Météo', subtitle: 'Données météo en temps réel' },
        'forecast': { section: 'forecast-section', title: 'Prévisions', subtitle: 'Prévisions météo 8 jours' },
        'alerts': { section: 'alerts-section', title: 'Alertes', subtitle: 'Alertes météo actives' },
        'history': { section: 'history-section', title: 'Historique', subtitle: 'Historique des données météo' }
    };
    
    const config = sectionMap[section];
    if (config) {
        document.getElementById(config.section).classList.remove('hidden');
        document.getElementById('pageTitle').textContent = config.title;
        document.getElementById('pageSubtitle').textContent = config.subtitle;
        
        // Highlight nav item
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            if (item.getAttribute('onclick').includes(section)) {
                item.classList.add('active', 'bg-blue-50', 'text-blue-600');
            }
        });
        
        // Load data for section
        if (section === 'weather') {
            fetchAllWeather();
        } else if (section === 'forecast') {
            fetchAllForecast();
        } else if (section === 'alerts') {
            fetchAllAlerts();
        } else if (section === 'history') {
            fetchAllHistory();
        }
    }
}

// API Calls
async function fetchCities() {
    try {
        document.getElementById('citiesLoading').classList.remove('hidden');
        document.getElementById('citiesContainer').classList.add('hidden');
        
        const response = await fetch(`${API_BASE_URL}/cities`);
        if (!response.ok) throw new Error('Erreur lors du chargement des villes');
        
        cities = await response.json();
        renderCities();
        
        document.getElementById('citiesLoading').classList.add('hidden');
        document.getElementById('citiesContainer').classList.remove('hidden');
    } catch (error) {
        console.error('Error fetching cities:', error);
        showToast('Erreur lors du chargement des villes', 'error');
        document.getElementById('citiesLoading').classList.add('hidden');
    }
}

async function fetchWeather(cityName) {
    try {
        const response = await fetch(`${API_BASE_URL}/weather/${encodeURIComponent(cityName)}`);
        if (!response.ok) throw new Error(`Erreur pour ${cityName}`);
        return await response.json();
    } catch (error) {
        console.error(`Error fetching weather for ${cityName}:`, error);
        return null;
    }
}

async function fetchAlerts(cityName) {
    try {
        const response = await fetch(`${API_BASE_URL}/alerts/${encodeURIComponent(cityName)}`);
        if (!response.ok) throw new Error(`Erreur pour ${cityName}`);
        return await response.json();
    } catch (error) {
        console.error(`Error fetching alerts for ${cityName}:`, error);
        return [];
    }
}

async function fetchHistory(cityName) {
    try {
        const url = `${API_BASE_URL}/history/${encodeURIComponent(cityName)}`;
        console.log(`Fetching history from: ${url}`);
        const response = await fetch(url);
        if (!response.ok) {
            console.warn(`History API returned ${response.status} for ${cityName}`);
            return [];
        }
        const data = await response.json();
        console.log(`History response for ${cityName}:`, data);
        if (!data) {
            console.warn(`No history data returned for ${cityName}`);
            return [];
        }
        const result = Array.isArray(data) ? data.slice(0, 10) : [];
        console.log(`Processed history for ${cityName}:`, result);
        return result;
    } catch (error) {
        console.error(`Error fetching history for ${cityName}:`, error);
        return [];
    }
}

async function fetchAllWeather() {
    if (cities.length === 0) {
        await fetchCities();
    }
    
    document.getElementById('weatherLoading').classList.remove('hidden');
    document.getElementById('weatherContainer').classList.add('hidden');
    
    weatherData = {};
    for (const city of cities) {
        weatherData[city.name] = await fetchWeather(city.name);
    }
    
    renderWeather();
    
    document.getElementById('weatherLoading').classList.add('hidden');
    document.getElementById('weatherContainer').classList.remove('hidden');
}

async function fetchForecast(cityName) {
    try {
        const url = `${API_BASE_URL}/weather/${encodeURIComponent(cityName)}/forecast`;
        console.log(`Fetching forecast from: ${url}`);
        const response = await fetch(url);
        if (!response.ok) {
            console.warn(`Forecast API returned ${response.status} for ${cityName}`);
            return [];
        }
        const data = await response.json();
        console.log(`Forecast response for ${cityName}:`, data);
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error(`Error fetching forecast for ${cityName}:`, error);
        return [];
    }
}

async function fetchAllForecast() {
    if (cities.length === 0) {
        await fetchCities();
    }
    
    const forecastLoading = document.getElementById('forecastLoading');
    const forecastContainer = document.getElementById('forecastContainer');
    
    forecastLoading.classList.remove('hidden');
    forecastContainer.classList.add('hidden');
    
    forecastData = {};
    try {
        // Fetch forecast for all cities
        for (const city of cities) {
            forecastData[city.name] = await fetchForecast(city.name);
        }
        
        renderForecast();
    } catch (error) {
        console.error('Error in fetchAllForecast:', error);
        showToast('Erreur lors du chargement des prévisions', 'error');
    } finally {
        forecastLoading.classList.add('hidden');
        forecastContainer.classList.remove('hidden');
    }
}

async function fetchAllAlerts() {
    if (cities.length === 0) {
        await fetchCities();
    }
    
    document.getElementById('alertsLoading').classList.remove('hidden');
    document.getElementById('alertsContainer').classList.add('hidden');
    
    alertsData = {};
    for (const city of cities) {
        alertsData[city.name] = await fetchAlerts(city.name);
    }
    
    renderAlerts();
    
    document.getElementById('alertsLoading').classList.add('hidden');
    document.getElementById('alertsContainer').classList.remove('hidden');
}

async function fetchAllHistory() {
    if (cities.length === 0) {
        await fetchCities();
    }
    
    document.getElementById('historyLoading').classList.remove('hidden');
    document.getElementById('historyContainer').classList.add('hidden');
    
    historyData = {};
    try {
        for (const city of cities) {
            // Try with the exact city name first
            let history = await fetchHistory(city.name);
            
            // If no history found, try with capitalized version
            if (!history || history.length === 0) {
                const capitalizedName = city.name.charAt(0).toUpperCase() + city.name.slice(1).toLowerCase();
                if (capitalizedName !== city.name) {
                    console.log(`Trying capitalized version: ${capitalizedName}`);
                    history = await fetchHistory(capitalizedName);
                }
            }
            
            // Store using the city name from the database (for display)
            historyData[city.name] = history || [];
            console.log(`History for ${city.name}:`, historyData[city.name]);
        }
        
        console.log('All historyData:', historyData);
        renderHistory();
    } catch (error) {
        console.error('Error in fetchAllHistory:', error);
        showToast('Erreur lors du chargement de l\'historique', 'error');
    } finally {
        document.getElementById('historyLoading').classList.add('hidden');
        document.getElementById('historyContainer').classList.remove('hidden');
    }
}

// Rendering Functions
function renderCities() {
    const tbody = document.getElementById('citiesTableBody');
    tbody.innerHTML = '';
    
    if (cities.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="px-6 py-12 text-center text-gray-500">
                    <i class="fas fa-city text-4xl mb-4 text-gray-300"></i>
                    <p>Aucune ville enregistrée</p>
                    <button onclick="openAddCityModal()" class="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                        Ajouter votre première ville
                    </button>
                </td>
            </tr>
        `;
        return;
    }
    
    cities.forEach(city => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-50 transition';
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${city.id}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center gap-2">
                    <i class="fas fa-map-marker-alt text-blue-500"></i>
                    <span class="text-sm font-medium text-gray-900">${city.name}</span>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${city.country || 'Maroc'}</td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button onclick="deleteCity(${city.id})" 
                        class="text-red-600 hover:text-red-900 transition">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function renderWeather() {
    const container = document.getElementById('weatherContainer');
    container.innerHTML = '';
    
    if (cities.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-500 py-12">Aucune ville disponible</p>';
        return;
    }
    
    cities.forEach(city => {
        const weather = weatherData[city.name];
        const card = createWeatherCard(city, weather);
        container.appendChild(card);
    });
}

function createWeatherCard(city, weather) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 fade-in';
    
    const icon = getWeatherIcon(weather?.condition);
    const temp = weather ? weather.temperature : '--';
    const condition = weather ? weather.condition : 'N/A';
    const humidity = weather ? weather.humidity : '--';
    
    card.innerHTML = `
        <div class="flex justify-between items-start mb-4">
            <div>
                <h4 class="text-lg font-bold text-gray-800">${city.name}</h4>
                <p class="text-sm text-gray-500">${city.country || 'Maroc'}</p>
            </div>
            <div class="text-4xl">${icon}</div>
        </div>
        
        <div class="space-y-3">
            <div class="flex items-center justify-between">
                <span class="text-gray-600">Température</span>
                <span class="text-2xl font-bold text-gray-800">${temp}°C</span>
            </div>
            
            <div class="flex items-center justify-between">
                <span class="text-gray-600">Condition</span>
                <span class="font-semibold text-gray-700">${condition}</span>
            </div>
            
            <div class="flex items-center justify-between">
                <span class="text-gray-600">Humidité</span>
                <span class="font-semibold text-gray-700">${humidity}%</span>
            </div>
        </div>
        
        ${!weather ? '<div class="mt-4 text-xs text-red-500"><i class="fas fa-exclamation-circle"></i> Données indisponibles</div>' : ''}
    `;
    
    return card;
}

function renderAlerts() {
    const container = document.getElementById('alertsContainer');
    container.innerHTML = '';
    
    let hasAlerts = false;
    
    cities.forEach(city => {
        const alerts = alertsData[city.name] || [];
        if (alerts.length > 0) {
            hasAlerts = true;
            const card = createAlertCard(city, alerts);
            container.appendChild(card);
        }
    });
    
    if (!hasAlerts) {
        container.innerHTML = `
            <div class="col-span-full bg-white rounded-xl shadow-md p-12 text-center">
                <i class="fas fa-check-circle text-6xl text-green-500 mb-4"></i>
                <p class="text-gray-600 text-lg">Aucune alerte active</p>
                <p class="text-gray-500 text-sm mt-2">Toutes les conditions météo sont normales</p>
            </div>
        `;
    }
}

function createAlertCard(city, alerts) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 fade-in';
    
    const alertItems = alerts.map(alert => {
        const badgeClass = getAlertBadgeClass(alert.type);
        const icon = getAlertIcon(alert.type);
        return `
            <div class="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <i class="${icon} mt-1"></i>
                <div class="flex-1">
                    <div class="flex items-center gap-2 mb-1">
                        <span class="${badgeClass} px-2 py-1 rounded text-xs font-semibold">${alert.type.toUpperCase()}</span>
                    </div>
                    <p class="text-sm text-gray-700">${alert.message}</p>
                </div>
            </div>
        `;
    }).join('');
    
    card.innerHTML = `
        <div class="flex items-center gap-3 mb-4">
            <i class="fas fa-map-marker-alt text-blue-500"></i>
            <h4 class="text-lg font-bold text-gray-800">${city.name}</h4>
        </div>
        <div class="space-y-2">
            ${alertItems}
        </div>
    `;
    
    return card;
}

function renderHistory() {
    const container = document.getElementById('historyContainer');
    container.innerHTML = '';
    
    if (cities.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-500 py-12">Aucune ville disponible</p>';
        return;
    }
    
    console.log('Rendering history for cities:', cities);
    console.log('historyData:', historyData);
    
    // First, reorganize historyData by the city field in the records themselves
    // This handles cases where the key doesn't match the city name in the data
    const reorganizedHistory = {};
    for (const [key, value] of Object.entries(historyData)) {
        if (Array.isArray(value) && value.length > 0) {
            // Group by the city field in each record
            value.forEach(record => {
                if (record.city) {
                    const cityName = record.city;
                    if (!reorganizedHistory[cityName]) {
                        reorganizedHistory[cityName] = [];
                    }
                    reorganizedHistory[cityName].push(record);
                }
            });
        }
    }
    console.log('Reorganized history by city field:', reorganizedHistory);
    
    let hasAnyHistory = false;
    cities.forEach(city => {
        // Try multiple matching strategies
        let history = historyData[city.name] || [];
        
        // Strategy 1: Try reorganized history by city field (case-insensitive)
        if (history.length === 0) {
            const cityNameLower = city.name.toLowerCase();
            for (const [cityName, records] of Object.entries(reorganizedHistory)) {
                if (cityName.toLowerCase() === cityNameLower) {
                    history = records;
                    console.log(`Found history for ${city.name} in reorganized data (${cityName})`);
                    break;
                }
            }
        }
        
        // Strategy 2: Case-insensitive lookup in original historyData
        if (history.length === 0) {
            const cityNameLower = city.name.toLowerCase();
            for (const [key, value] of Object.entries(historyData)) {
                if (key.toLowerCase() === cityNameLower && Array.isArray(value) && value.length > 0) {
                    history = value;
                    console.log(`Found history for ${city.name} using case-insensitive match with ${key}`);
                    break;
                }
            }
        }
        
        // Strategy 3: Search all historyData for records matching this city
        if (history.length === 0) {
            const cityNameLower = city.name.toLowerCase();
            for (const [key, value] of Object.entries(historyData)) {
                if (Array.isArray(value) && value.length > 0) {
                    const matchingRecords = value.filter(record => 
                        record.city && record.city.toLowerCase() === cityNameLower
                    );
                    if (matchingRecords.length > 0) {
                        history = matchingRecords;
                        console.log(`Found history for ${city.name} by filtering records from ${key}`);
                        break;
                    }
                }
            }
        }
        
        console.log(`City: ${city.name}, History length: ${history.length}`, history);
        if (history.length > 0) {
            hasAnyHistory = true;
        }
        const card = createHistoryCard(city, history);
        container.appendChild(card);
    });
    
    // Only show "no data" message if NO cities have history AND we have cities
    if (!hasAnyHistory && cities.length > 0) {
        // Don't add the message if we already have city cards showing "no data"
        // The individual city cards will show the message
    }
}

function createHistoryCard(city, history) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 fade-in';
    
    if (history.length === 0) {
        card.innerHTML = `
            <div class="flex items-center gap-3 mb-4">
                <i class="fas fa-map-marker-alt text-blue-500"></i>
                <h4 class="text-lg font-bold text-gray-800">${city.name}</h4>
            </div>
            <p class="text-gray-500 text-sm">Aucun historique disponible</p>
        `;
        return card;
    }
    
    const historyItems = history.map(record => {
        const icon = getWeatherIconSmall(record.condition);
        let date = 'Date inconnue';
        try {
            if (record.recordedAt) {
                // Handle different date formats
                const dateObj = new Date(record.recordedAt);
                if (!isNaN(dateObj.getTime())) {
                    date = dateObj.toLocaleString('fr-FR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    });
                } else {
                    // Try parsing as ISO string or other formats
                    date = record.recordedAt;
                }
            }
        } catch (e) {
            console.warn('Error parsing date:', record.recordedAt, e);
            date = record.recordedAt || 'Date inconnue';
        }
        
        return `
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div class="flex items-center gap-3">
                    <div>${icon}</div>
                    <div>
                        <p class="text-sm font-semibold text-gray-800">${record.temperature}°C - ${record.condition || 'N/A'}</p>
                        <p class="text-xs text-gray-500">${date}</p>
                    </div>
                </div>
                <span class="text-xs text-gray-500">${record.humidity || '--'}%</span>
            </div>
        `;
    }).join('');
    
    card.innerHTML = `
        <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-3">
                <i class="fas fa-map-marker-alt text-blue-500"></i>
                <h4 class="text-lg font-bold text-gray-800">${city.name}</h4>
            </div>
            <span class="text-xs text-gray-500">${history.length} entrées</span>
        </div>
        <div class="space-y-2 max-h-96 overflow-y-auto">
            ${historyItems}
        </div>
    `;
    
    return card;
}

function renderForecast() {
    const container = document.getElementById('forecastContainer');
    container.innerHTML = '';
    
    if (cities.length === 0) {
        container.innerHTML = '<p class="text-center text-gray-500 py-12">Aucune ville disponible</p>';
        return;
    }
    
    // Display forecast for all cities
    let hasAnyForecast = false;
    const forecastCards = [];
    
    cities.forEach(city => {
        const forecast = forecastData[city.name] || [];
        if (forecast.length > 0) {
            hasAnyForecast = true;
            const cityForecastCard = createCityForecastCard(city, forecast);
            forecastCards.push(cityForecastCard);
        }
    });
    
    if (!hasAnyForecast) {
        container.innerHTML = `
            <div class="bg-white rounded-xl shadow-md p-12 text-center">
                <i class="fas fa-calendar-alt text-6xl text-gray-300 mb-4"></i>
                <p class="text-gray-600 text-lg mb-2">Aucune prévision disponible</p>
                <p class="text-gray-500 text-sm">Les prévisions seront chargées automatiquement</p>
            </div>
        `;
        return;
    }
    
    // Create a grid layout for all city forecasts
    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 gap-6';
    forecastCards.forEach(card => grid.appendChild(card));
    container.appendChild(grid);
}

function createCityForecastCard(city, forecast) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 fade-in';
    
    const forecastItems = forecast.map((day, index) => {
        const icon = getWeatherIconSmall(day.condition);
        let dayName = '';
        let dateStr = '';
        
        try {
            // Handle date - could be string or object
            let date;
            if (typeof day.date === 'string') {
                date = new Date(day.date);
            } else if (day.date && day.date.year) {
                // Handle LocalDate format from Java (if serialized as object)
                date = new Date(day.date.year, day.date.monthValue - 1, day.date.dayOfMonth);
            } else {
                date = new Date();
            }
            
            if (index === 0) {
                dayName = "Aujourd'hui";
            } else if (index === 1) {
                dayName = "Demain";
            } else {
                dayName = date.toLocaleDateString('fr-FR', { weekday: 'long' });
            }
            
            dateStr = date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
        } catch (e) {
            console.warn('Error parsing forecast date:', day.date, e);
            dayName = index === 0 ? "Aujourd'hui" : index === 1 ? "Demain" : `Jour ${index + 1}`;
            dateStr = '';
        }
        
        return `
            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div class="flex items-center gap-4 flex-1">
                    <div>${icon}</div>
                    <div class="flex-1">
                        <p class="font-semibold text-gray-800">${dayName}${dateStr ? ' - ' + dateStr : ''}</p>
                        <p class="text-sm text-gray-500">${day.condition || 'N/A'}</p>
                    </div>
                </div>
                <div class="text-right">
                    <div class="flex items-center gap-2">
                        <span class="text-lg font-bold text-gray-800">${day.maxTemperature}°</span>
                        <span class="text-sm text-gray-500">/${day.minTemperature}°</span>
                    </div>
                    <p class="text-xs text-gray-500">${day.humidity || '--'}%</p>
                </div>
            </div>
        `;
    }).join('');
    
    card.innerHTML = `
        <div class="flex items-center gap-3 mb-6">
            <i class="fas fa-map-marker-alt text-blue-500"></i>
            <h4 class="text-xl font-bold text-gray-800">${city.name}</h4>
            <span class="text-sm text-gray-500">- Prévisions 8 jours</span>
        </div>
        <div class="space-y-2 max-h-96 overflow-y-auto">
            ${forecastItems}
        </div>
    `;
    
    return card;
}

// Utility Functions
function getWeatherIcon(condition) {
    if (!condition) {
        return '<i class="fas fa-cloud-sun text-blue-400 text-4xl"></i>';
    }
    
    const conditionUpper = condition.toUpperCase();
    
    // Map conditions to Font Awesome icons with colors
    if (conditionUpper.includes('SOLEIL') || conditionUpper.includes('SUNNY') || conditionUpper.includes('CLEAR')) {
        return '<i class="fas fa-sun text-yellow-400 text-4xl"></i>';
    } else if (conditionUpper.includes('PLUIE') || conditionUpper.includes('RAIN') || conditionUpper.includes('DRIZZLE')) {
        return '<i class="fas fa-cloud-rain text-blue-500 text-4xl"></i>';
    } else if (conditionUpper.includes('ORAGE') || conditionUpper.includes('THUNDERSTORM')) {
        return '<i class="fas fa-bolt text-yellow-500 text-4xl"></i>';
    } else if (conditionUpper.includes('NUAGEUX') || conditionUpper.includes('CLOUDY') || conditionUpper.includes('CLOUDS')) {
        return '<i class="fas fa-cloud text-gray-400 text-4xl"></i>';
    } else if (conditionUpper.includes('NEIGE') || conditionUpper.includes('SNOW')) {
        return '<i class="fas fa-snowflake text-blue-300 text-4xl"></i>';
    } else if (conditionUpper.includes('BROUILLARD') || conditionUpper.includes('FOG') || conditionUpper.includes('MIST') || conditionUpper.includes('HAZE')) {
        return '<i class="fas fa-smog text-gray-300 text-4xl"></i>';
    } else {
        return '<i class="fas fa-cloud-sun text-blue-400 text-4xl"></i>';
    }
}

function getWeatherIconSmall(condition) {
    if (!condition) {
        return '<i class="fas fa-cloud-sun text-blue-400"></i>';
    }
    
    const conditionUpper = condition.toUpperCase();
    
    // Smaller version for forecast cards
    if (conditionUpper.includes('SOLEIL') || conditionUpper.includes('SUNNY') || conditionUpper.includes('CLEAR')) {
        return '<i class="fas fa-sun text-yellow-400 text-2xl"></i>';
    } else if (conditionUpper.includes('PLUIE') || conditionUpper.includes('RAIN') || conditionUpper.includes('DRIZZLE')) {
        return '<i class="fas fa-cloud-rain text-blue-500 text-2xl"></i>';
    } else if (conditionUpper.includes('ORAGE') || conditionUpper.includes('THUNDERSTORM')) {
        return '<i class="fas fa-bolt text-yellow-500 text-2xl"></i>';
    } else if (conditionUpper.includes('NUAGEUX') || conditionUpper.includes('CLOUDY') || conditionUpper.includes('CLOUDS')) {
        return '<i class="fas fa-cloud text-gray-400 text-2xl"></i>';
    } else if (conditionUpper.includes('NEIGE') || conditionUpper.includes('SNOW')) {
        return '<i class="fas fa-snowflake text-blue-300 text-2xl"></i>';
    } else if (conditionUpper.includes('BROUILLARD') || conditionUpper.includes('FOG') || conditionUpper.includes('MIST') || conditionUpper.includes('HAZE')) {
        return '<i class="fas fa-smog text-gray-300 text-2xl"></i>';
    } else {
        return '<i class="fas fa-cloud-sun text-blue-400 text-2xl"></i>';
    }
}

function getAlertBadgeClass(type) {
    const classes = {
        'chaleur': 'bg-red-100 text-red-800',
        'froid': 'bg-blue-100 text-blue-800',
        'pluie': 'bg-yellow-100 text-yellow-800',
        'erreur': 'bg-gray-100 text-gray-800'
    };
    return classes[type] || 'bg-gray-100 text-gray-800';
}

function getAlertIcon(type) {
    const icons = {
        'chaleur': 'fas fa-fire text-red-500',
        'froid': 'fas fa-snowflake text-blue-500',
        'pluie': 'fas fa-cloud-rain text-yellow-500',
        'erreur': 'fas fa-exclamation-circle text-gray-500'
    };
    return icons[type] || 'fas fa-info-circle text-gray-500';
}

// City Management
function openAddCityModal() {
    document.getElementById('addCityModal').classList.remove('hidden');
    document.getElementById('addCityModal').classList.add('flex');
    setTimeout(() => {
        document.querySelector('.modal-content').classList.remove('scale-95');
        document.querySelector('.modal-content').classList.add('scale-100');
    }, 10);
}

function closeAddCityModal() {
    document.querySelector('.modal-content').classList.remove('scale-100');
    document.querySelector('.modal-content').classList.add('scale-95');
    setTimeout(() => {
        document.getElementById('addCityModal').classList.add('hidden');
        document.getElementById('addCityModal').classList.remove('flex');
        document.getElementById('addCityForm').reset();
    }, 200);
}

async function addCity(event) {
    event.preventDefault();
    
    const cityData = {
        name: document.getElementById('cityName').value.trim(),
        country: document.getElementById('cityCountry').value.trim() || 'Maroc'
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/cities`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(cityData)
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Erreur lors de l\'ajout de la ville');
        }
        
        closeAddCityModal();
        showToast('Ville ajoutée avec succès', 'success');
        await fetchCities();
        
        // Refresh other sections if needed
        if (document.getElementById('weather-section').classList.contains('hidden') === false) {
            await fetchAllWeather();
        }
        if (document.getElementById('forecast-section').classList.contains('hidden') === false) {
            await fetchAllForecast();
        }
    } catch (error) {
        console.error('Error adding city:', error);
        showToast(error.message || 'Erreur lors de l\'ajout de la ville', 'error');
    }
}

async function deleteCity(cityId) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette ville ?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/cities/${cityId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Erreur lors de la suppression');
        
        showToast('Ville supprimée avec succès', 'success');
        await fetchCities();
        
        // Refresh other sections
        if (document.getElementById('weather-section').classList.contains('hidden') === false) {
            await fetchAllWeather();
        }
        if (document.getElementById('alerts-section').classList.contains('hidden') === false) {
            await fetchAllAlerts();
        }
        if (document.getElementById('history-section').classList.contains('hidden') === false) {
            await fetchAllHistory();
        }
    } catch (error) {
        console.error('Error deleting city:', error);
        showToast('Erreur lors de la suppression', 'error');
    }
}

// Refresh Functions
async function refreshAll() {
    const icon = document.getElementById('refreshIcon');
    icon.classList.add('fa-spin');
    
    try {
        await fetchCities();
        
        const activeSection = document.querySelector('.section-content:not(.hidden)').id;
        if (activeSection === 'weather-section') {
            await fetchAllWeather();
        } else if (activeSection === 'forecast-section') {
            await fetchAllForecast();
        } else if (activeSection === 'alerts-section') {
            await fetchAllAlerts();
        } else if (activeSection === 'history-section') {
            await fetchAllHistory();
        }
        
        showToast('Données actualisées', 'success');
    } catch (error) {
        console.error('Error refreshing:', error);
        showToast('Erreur lors de l\'actualisation', 'error');
    } finally {
        setTimeout(() => {
            icon.classList.remove('fa-spin');
        }, 1000);
    }
}

function startAutoRefresh() {
    // Refresh every 30 seconds
    refreshInterval = setInterval(async () => {
        const activeSection = document.querySelector('.section-content:not(.hidden)').id;
        
        if (activeSection === 'weather-section') {
            await fetchAllWeather();
        } else if (activeSection === 'forecast-section') {
            await fetchAllForecast();
        } else if (activeSection === 'alerts-section') {
            await fetchAllAlerts();
        } else if (activeSection === 'history-section') {
            await fetchAllHistory();
        }
    }, 30000);
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = document.getElementById('toastIcon');
    
    toastMessage.textContent = message;
    
    if (type === 'error') {
        toast.classList.remove('border-green-500');
        toast.classList.add('border-red-500');
        toastIcon.className = 'fas fa-exclamation-circle text-red-500';
    } else {
        toast.classList.remove('border-red-500');
        toast.classList.add('border-green-500');
        toastIcon.className = 'fas fa-check-circle text-green-500';
    }
    
    toast.classList.remove('hidden', 'translate-x-full');
    toast.classList.add('translate-x-0');
    
    setTimeout(() => {
        toast.classList.remove('translate-x-0');
        toast.classList.add('translate-x-full');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 300);
    }, 3000);
}

