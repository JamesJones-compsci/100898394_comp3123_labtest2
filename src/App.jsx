// src/App.jsx
import React, { useState, useEffect } from "react";
import "./styles/App.css";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

const API_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function App() {
  // ----------------- STATE -----------------
  const [city, setCity] = useState("Toronto"); // default city
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // read API key from environment
  const apiKey = process.env.REACT_APP_WEATHER_API_KEY;

  // ----------------- EFFECTS -----------------
  // Fetch weather data when the app first loads (for the default city)
  useEffect(() => {
    // only try to fetch if we actually have an API key
    if (!apiKey) {
      setError(
        "Missing API key. Please set REACT_APP_WEATHER_API_KEY in your .env file."
      );
      return;
    }

    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // empty dependency array: run once on mount

  // ----------------- HELPERS -----------------
  const fetchWeather = async (cityName) => {
    try {
      setLoading(true);
      setError("");
      setWeatherData(null);

      const url = `${API_BASE_URL}?q=${encodeURIComponent(
        cityName
      )}&appid=${apiKey}&units=metric`;

      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`City "${cityName}" not found.`);
        } else {
          throw new Error("Failed to fetch weather data. Try again later.");
        }
      }

      const data = await response.json();
      setWeatherData(data);
      setCity(cityName); // update the city state to the successful search
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong while fetching weather.");
    } finally {
      setLoading(false);
    }
  };

  // ----------------- HANDLERS -----------------
  const handleSearch = (newCity) => {
    // trigger a new fetch for whatever the user typed
    fetchWeather(newCity);
  };

  // ----------------- RENDER -----------------
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Weather App</h1>
        <p className="app-subtitle">
          Enter a city name to see the current weather
        </p>
      </header>

      <main className="app-main">
        <SearchBar city={city} onSearch={handleSearch} />

        <section className="app-content">
          {loading && <p className="status-message">Loading weather...</p>}

          {error && !loading && (
            <p className="status-message error-message">{error}</p>
          )}

          {weatherData && !loading && !error && (
            <WeatherCard data={weatherData} />
          )}

          {!weatherData && !loading && !error && (
            <p className="status-message">
              No weather loaded yet. Try searching for a city!
            </p>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <small>COMP 3123 - Lab Test 2 · 100898394</small>
      </footer>
    </div>
  );
}

export default App;
