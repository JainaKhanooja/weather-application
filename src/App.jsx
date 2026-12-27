
import { useState } from "react";
import SearchBox from "./components/SearchBox";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);

  const iconCode = weather?.weather[0]?.icon;

  const iconUrl = iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    : "";

  return (
    <div className="app-container">

      <header className="app-header">
        <h1>Weather Application</h1>
        <p>Discover the weather conditions in your city</p>
      </header>

      <SearchBox onWeatherChange={setWeather} />

      {weather && (
        <div className="weather-card">

          <div className="location-section">
            <h2>{weather.name}</h2>
            <p>Current Weather</p>
          </div>

          <div className="weather-main">
            <img
              className="weather-icon"
              src={iconUrl}
              alt={weather.weather[0].description}
            />

            <h3 className="temperature">
              {Math.round(weather.main.temp)}°C
            </h3>

            <p className="description">
              {weather.weather[0].description}
            </p>
          </div>

          <div className="weather-divider"></div>

          <div className="weather-details">

            <div className="detail-box">
              <span className="detail-icon">💧</span>
              <p>Humidity</p>
              <strong>{weather.main.humidity}%</strong>
            </div>

            <div className="detail-box">
              <span className="detail-icon">💨</span>
              <p>Wind Speed</p>
              <strong>{weather.wind.speed} m/s</strong>
            </div>

            <div className="detail-box">
              <span className="detail-icon">🌡️</span>
              <p>Feels Like</p>
              <strong>
                {Math.round(weather.main.feels_like)}°C
              </strong>
            </div>

          </div>
        </div>
      )}

      <footer className="app-footer">
        <p>Weather Application | Powered by OpenWeatherMap</p>
      </footer>

    </div>
  );
}

export default App;
