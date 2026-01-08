import React, { useState } from "react";
import axios from "axios";
import WeatherCharts from "./WeatherCharts";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      const res = await axios.get(
        "http://localhost:8081/api/weather",
        { params: { city } }
      );
      setWeather(res.data);
      setError("");
    } catch {
      setWeather(null);
      setError("City not found or backend not running");
    }
  };

  const formatTime = (unix) =>
    new Date(unix * 1000).toLocaleTimeString();

  return (
    <div
      style={{
        ...styles.bg,
        background: darkMode
          ? "linear-gradient(135deg, #141E30, #243B55)"
          : styles.bg.background,
        color: darkMode ? "#fff" : "#000"
      }}
    >
      <div
        style={{
          ...styles.card,
          background: darkMode ? "#1e1e1e" : "#fff",
          color: darkMode ? "#fff" : "#000"
        }}
      >
        <h2 style={styles.title}>🌍 Global Weather App</h2>

        {/* 🌙 Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={styles.toggleBtn}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>

        <div style={styles.searchBox}>
          <input
            style={styles.input}
            placeholder="Enter any city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button style={styles.button} onClick={getWeather}>
            Get Weather
          </button>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {weather && (
          <div style={styles.info}>
            <h3>{weather.city}, {weather.country}</h3>

            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt="weather"
            />

            <p style={styles.temp}>{weather.temperature} °C</p>
            <p style={styles.desc}>
              {weather.weatherMain} – {weather.weatherDescription}
            </p>

            <hr />

            <div style={styles.grid}>
              <p><b>Feels Like:</b> {weather.feelsLike} °C</p>
              <p><b>Humidity:</b> {weather.humidity}%</p>
              <p><b>Min Temp:</b> {weather.tempMin} °C</p>
              <p><b>Max Temp:</b> {weather.tempMax} °C</p>
              <p><b>Pressure:</b> {weather.pressure} hPa</p>
              <p><b>Visibility:</b> {weather.visibility} m</p>
              <p><b>Wind Speed:</b> {weather.windSpeed} m/s</p>
              <p><b>Wind Gust:</b> {weather.windGust} m/s</p>
              <p><b>Wind Degree:</b> {weather.windDegree}°</p>
              <p><b>Latitude:</b> {weather.latitude}</p>
              <p><b>Longitude:</b> {weather.longitude}</p>
              <p><b>Sunrise:</b> {formatTime(weather.sunrise)}</p>
              <p><b>Sunset:</b> {formatTime(weather.sunset)}</p>
            </div>

            {/* 📊 Weather Charts */}
            <WeatherCharts weather={weather} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;

/* 🎨 STYLES */
const styles = {
  bg: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #74ebd5, #9face6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, sans-serif"
  },
  card: {
    borderRadius: "20px",
    padding: "25px",
    width: "100%",
    maxWidth: "500px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
    textAlign: "center"
  },
  title: {
    marginBottom: "10px"
  },
  toggleBtn: {
    marginBottom: "15px",
    padding: "6px 14px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer"
  },
  searchBox: {
    display: "flex",
    gap: "10px"
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ccc"
  },
  button: {
    background: "#4facfe",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  error: {
    color: "red",
    marginTop: "10px"
  },
  info: {
    marginTop: "20px"
  },
  temp: {
    fontSize: "38px",
    fontWeight: "bold"
  },
  desc: {
    textTransform: "capitalize",
    color: "#aaa"
  },
  grid: {
    marginTop: "15px",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px",
    fontSize: "14px",
    textAlign: "left"
  }
};
