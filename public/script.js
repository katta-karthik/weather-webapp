// DOM Elements
const form = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const weatherDisplay = document.getElementById('weather-display');
const errorMessage = document.getElementById('error-message');
const searchHistory = document.getElementById('search-history');

// Constants
const HISTORY_KEY = 'weather_search_history';
const HISTORY_LIMIT = 5;

// Local Storage Management
function getHistory() {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
}

function saveHistory(history) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function updateHistory(city) {
    let history = getHistory();
    history = history.filter(item => item.toLowerCase() !== city.toLowerCase());
    history.unshift(city);
    
    if (history.length > HISTORY_LIMIT) {
        history = history.slice(0, HISTORY_LIMIT);
    }
    
    saveHistory(history);
    renderHistory();
}

// UI Rendering
function renderHistory() {
    const history = getHistory();
    searchHistory.innerHTML = '';
    
    history.forEach(city => {
        const li = document.createElement('li');
        li.textContent = city;
        li.onclick = () => fetchWeather(city);
        searchHistory.appendChild(li);
    });
}

function clearMessages() {
    errorMessage.textContent = '';
    weatherDisplay.innerHTML = '';
}

// Weather API
async function fetchWeather(city) {
    clearMessages();
    
    try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to fetch weather data');
        }
        
        displayWeather(data);
        updateHistory(data.city);
        
    } catch (error) {
        errorMessage.textContent = error.message;
    }
}

function displayWeather(data) {
    weatherDisplay.innerHTML = `
        <h3>${data.city}</h3>
        <img src="https://openweathermap.org/img/wn/${data.icon}@2x.png" alt="${data.description}">
        <p><strong>Temperature:</strong> ${data.temperature}°C</p>
        <p><strong>Humidity:</strong> ${data.humidity}%</p>
        <p><strong>Description:</strong> ${data.description}</p>
    `;
}

// Event Listeners
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();
    
    if (city) {
        fetchWeather(city);
        cityInput.value = '';
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', renderHistory);
