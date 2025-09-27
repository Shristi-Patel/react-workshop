import React, { useState } from "react";
import { Box, Typography, Container, Alert } from "@mui/material";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";

const API_KEY = "5a574bd5240e4203d42686448c27591c"; // replace with your OpenWeather API key

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    try {
      setError("");
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) {
        setError("❌ City not found!");
        setWeather(null);
        return;
      }

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError("⚠️ Something went wrong. Try again!");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{ color: "white", fontWeight: "bold" }}
        >
          🌤 Weather App
        </Typography>

        <SearchBar onSearch={fetchWeather} />

        {error && (
          <Alert severity="error" sx={{ mt: 2, textAlign: "center" }}>
            {error}
          </Alert>
        )}

        {weather && <WeatherCard weather={weather} />}
      </Container>
    </Box>
  );
}

export default App;
