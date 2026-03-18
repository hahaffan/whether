import { useState, useEffect } from "react";
import "./App.css";

import SearchBar from "./components/SearchBar";
import UnitToggle from "./components/UnitToggle";
import WeatherCard from "./components/WeatherCard";
import RecentSearches from "./components/RecentSearches";

const API_KEY = "67181a9decb3c81261137c85f24e31b8";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("metric");
  const [recentCities, setRecentCities] = useState([]);
  const [filterText, setFilterText] = useState("");

  // load recent cities
  useEffect(() => {
    const saved = localStorage.getItem("recentCities");
    if (saved) setRecentCities(JSON.parse(saved));
  }, []);

  // save recent cities
  useEffect(() => {
    localStorage.setItem("recentCities", JSON.stringify(recentCities));
  }, [recentCities]);

  const fetchWeather = async (searchCity, selectedUnit) => {
    if (!searchCity.trim()) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(searchCity.trim())}&appid=${API_KEY}&units=${selectedUnit}`
      );

      if (!response.ok) {
        if (response.status === 404) throw new Error("City not found.");
        if (response.status === 401) throw new Error("Invalid API key.");
        throw new Error("Failed to fetch weather.");
      }

      const data = await response.json();

      setWeather({
        city: data.name,
        country: data.sys.country,
        temperature: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        condition: data.weather[0].main,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed),
      });

      setRecentCities(prev => {
        const filtered = prev.filter(
          c => c.toLowerCase() !== data.name.toLowerCase()
        );
        return [data.name, ...filtered].slice(0, 8);
      });

    } catch (err) {
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city, unit);
  };

  const handleToggleUnit = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);
    if (weather) fetchWeather(weather.city, newUnit);
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Weather Checker</h1>

        <p className="status-text">
          {loading && "Searching..."}
          {!loading && error && error}
          {!loading && !weather && !error && "Search for a city to see its weather"}
        </p>

        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={handleSearch}
          loading={loading}
        />

        <UnitToggle unit={unit} onToggle={handleToggleUnit} />

        {weather && !loading && (
          <WeatherCard weather={weather} unit={unit} />
        )}

        <RecentSearches
          recentCities={recentCities}
          filterText={filterText}
          setFilterText={setFilterText}
          onCityClick={(c) => fetchWeather(c, unit)}
          onClear={() => setRecentCities([])}
        />
      </div>
    </div>
  );
}

export default App;