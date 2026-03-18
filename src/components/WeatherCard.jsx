function WeatherCard({ weather, unit }) {
  const tempUnit = unit === "metric" ? "°C" : "°F";
  const windUnit = unit === "metric" ? "m/s" : "mph";

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div>
          <h2 className="weather-city">
            {weather.city}, {weather.country}
          </h2>
          <p className="weather-desc">{weather.description}</p>
        </div>

        <img
          className="weather-icon"
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.description}
        />
      </div>

      <div className="weather-body">
        <div className="temp-main">
          <span className="temp-value">{weather.temperature}</span>
          <span className="temp-unit">{tempUnit}</span>
        </div>

        <div className="weather-details">
          <div className="detail-item">
            <span className="detail-label">Feels Like</span>
            <span className="detail-value">
              {weather.feelsLike}{tempUnit}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Condition</span>
            <span className="detail-value">{weather.condition}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{weather.humidity}%</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Wind</span>
            <span className="detail-value">
              {weather.wind} {windUnit}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;