require('dotenv').config();
const express = require('express');
const path = require('path');

// Use built-in fetch for Node.js 18+ or fallback to node-fetch
let fetch;
if (globalThis.fetch) {
    fetch = globalThis.fetch;
} else {
    fetch = require('node-fetch');
}

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Weather API endpoint
app.get('/api/weather', async (req, res) => {
    const city = req.query.city;
    
    if (!city) {
        return res.status(400).json({ error: 'City parameter is required.' });
    }
    
    const apiKey = process.env.OPENWEATHER_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'Weather API key not configured.' });
    }
    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (response.status !== 200) {
            return res.status(response.status).json({ error: data.message || 'Error fetching weather data.' });
        }
        
        const weather = {
            city: data.name,
            temperature: data.main.temp,
            humidity: data.main.humidity,
            description: data.weather[0].description,
            icon: data.weather[0].icon
        };
        
        res.json(weather);
    } catch (err) {
        console.error('Weather API error:', err.message);
        res.status(500).json({ error: 'Failed to fetch weather data.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
