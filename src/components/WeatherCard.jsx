import React from "react";

function WeatherCard({ data }) {
  // For now, just show JSON
  // Later, we’ll display real fields like temperature, description, icon, etc.
  return (
    <div className="weather-card">
      <h2>Weather Result</h2>
      <pre className="weather-debug">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export default WeatherCard;
