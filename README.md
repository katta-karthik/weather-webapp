# Weather Dashboard with Location History

A modern, responsive web application that provides real-time weather information with persistent search history functionality.

## Features

- **Real-time Weather Data**: Fetches current weather information from OpenWeatherMap API
- **Search History**: Maintains a persistent history of the last 5 searched cities using localStorage
- **Responsive Design**: Clean, modern UI that works across different screen sizes
- **Error Handling**: Comprehensive error handling for API failures and invalid city names
- **RESTful API**: Clean backend API structure following REST principles

## Tech Stack

### Backend
- **Node.js** with Express.js framework
- **dotenv** for environment variable management
- **OpenWeatherMap API** integration

### Frontend
- **Vanilla JavaScript** (ES6+)
- **HTML5** semantic markup
- **CSS3** with modern features (Grid, Flexbox, gradients)
- **LocalStorage** for client-side data persistence

## Project Structure

```
weather-dashboard/
├── server.js              # Express server and API routes
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables (API keys)
├── README.md              # Project documentation
└── public/
    ├── index.html         # Main HTML structure
    ├── style.css          # Styling and responsive design
    └── script.js          # Client-side JavaScript logic
```

## API Endpoints

### GET /api/weather
Fetches weather data for a specified city.

**Query Parameters:**
- `city` (required): Name of the city

**Response:**
```json
{
  "city": "London",
  "temperature": 15.2,
  "humidity": 65,
  "description": "partly cloudy",
  "icon": "02d"
}
```

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Create a `.env` file in the root directory
   - Add your OpenWeatherMap API key:
     ```
     OPENWEATHER_API_KEY=your_api_key_here
     ```

4. **Start the application**
   ```bash
   npm start
   ```

5. **Access the application**
   - Open your browser and navigate to `http://localhost:3000`

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENWEATHER_API_KEY` | Your OpenWeatherMap API key | Yes |
| `PORT` | Port number for the server (default: 3000) | No |

## Key Implementation Details

### Frontend Architecture
- **Modular JavaScript**: Organized into clear functions for different responsibilities
- **Event-driven UI**: Uses modern event listeners and async/await
- **LocalStorage Management**: Efficient handling of search history with automatic cleanup

### Backend Architecture
- **Express Middleware**: Static file serving and error handling
- **API Security**: Environment-based API key management
- **Error Handling**: Comprehensive error responses with appropriate HTTP status codes

### Code Quality
- **Clean Code Principles**: Descriptive variable names and function separation
- **Error Boundaries**: Graceful handling of network failures and invalid inputs
- **Performance**: Minimal dependencies and efficient DOM manipulation

## Development Decisions

1. **Vanilla JavaScript**: Chosen over frameworks to demonstrate fundamental web development skills
2. **LocalStorage**: Used for persistence without requiring a database setup
3. **RESTful Design**: Clean API structure following REST conventions
4. **Environmental Configuration**: Secure API key management using environment variables

## Future Enhancements

- [ ] Add weather forecast (5-day)
- [ ] Implement geolocation-based weather
- [ ] Add unit conversion (Celsius/Fahrenheit)
- [ ] Include more weather details (wind speed, pressure)
- [ ] Add weather maps integration

## Author

Built for MLH Fellowship application - demonstrating full-stack web development capabilities.
