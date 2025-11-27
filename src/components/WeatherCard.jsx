import React from "react";
import "../styles/WeatherCard.css";

function WeatherCard({ data }) {
  if (!data) return null;

  const cityName = data.name;
  const country = data.sys?.country;
  const temp = Math.round(data.main?.temp);
  const feelsLike = Math.round(data.main?.feels_like);
  const humidity = data.main?.humidity;
  const windSpeed = data.wind?.speed;

  const weatherMain = data.weather?.[0]?.main;
  const weatherDescription = data.weather?.[0]?.description;
  const iconCode = data.weather?.[0]?.icon;

  const iconUrl = iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    : null;

  return (
    <div className="weather-card">
      <div className="weather-card-header">
        <div>
          <h2>
            {cityName}
            {country ? `, ${country}` : ""}
          </h2>
          {weatherMain && (
            <p className="weather-main">
              {weatherMain} — {weatherDescription}
            </p>
          )}
        </div>
        {iconUrl && (
          <img
            src={iconUrl}
            alt={weatherDescription || "Weather icon"}
            className="weather-icon"
          />
        )}
      </div>

      <div className="weather-card-body">
        <p className="weather-temp">
          {temp}°C
          <span className="feels-like"> (feels like {feelsLike}°C)</span>
        </p>

        <p className="weather-extra">
          Humidity: {humidity}% · Wind: {windSpeed} m/s
        </p>
      </div>
    </div>
  );
}

export default WeatherCard;
