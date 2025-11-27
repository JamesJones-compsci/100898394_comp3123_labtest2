import React, { useState } from "react";
import "./styles/App.css";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

function App() {
  // ----------------- STATE -----------------
  // city: what the user wants to search for
  const [city, setCity] = useState("Toronto"); // default city

  // weatherData: object returned from the API (will fill later)
  const [weatherData, setWeatherData] = useState(null);

  // loading + error: for UI feedback
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ----------------- HANDLERS -----------------
  // This will eventually trigger the API call.
  const handleSearch = (newCity) => {
    setCity(newCity);
    console.log("Search requested for:", newCity);
    // later: call fetchWeather(newCity)
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Weather App</h1>
        <p className="app-subtitle">
          Enter a city name to see the current weather
        </p>
      </header>

      <main className="app-main">
        {/* SearchBar receives current city and a callback as props */}
        <SearchBar city={city} onSearch={handleSearch} />

        {/* Show messages / loading / error / data */}
        <section className="app-content">
          {loading && <p className="status-message">Loading weather...</p>}

          {error && !loading && (
            <p className="status-message error-message">{error}</p>
          )}

          {/* WeatherCard will display weatherData when we have it */}
          {weatherData && !loading && !error && (
            <WeatherCard data={weatherData} />
          )}

          {/* For now, show a placeholder when no data yet */}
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
