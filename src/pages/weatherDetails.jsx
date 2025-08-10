import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function WeatherDetails() {
  const { city } = useParams();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY"; // Replace with your API key

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (!res.ok) throw new Error("City not found");
        const data = await res.json();
        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading weather...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Weather in {city}</h2>
      <p>Temperature: {weather.main.temp}°C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Condition: {weather.weather[0].description}</p>

      {/* Bonus: Google Maps Embed */}
      <iframe
        title="map"
        width="400"
        height="300"
        style={{ marginTop: "20px", border: "none" }}
        src={`https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${city}`}
        allowFullScreen
      ></iframe>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function WeatherDetails() {
  const { city } = useParams();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY"; // Replace with your API key

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (!res.ok) throw new Error("City not found");
        const data = await res.json();
        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading weather...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Weather in {city}</h2>
      <p>Temperature: {weather.main.temp}°C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Condition: {weather.weather[0].description}</p>

      {/* Bonus: Google Maps Embed */}
      <iframe
        title="map"
        width="400"
        height="300"
        style={{ marginTop: "20px", border: "none" }}
        src={`https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${city}`}
        allowFullScreen
      ></iframe>
    </div>
  );
}
