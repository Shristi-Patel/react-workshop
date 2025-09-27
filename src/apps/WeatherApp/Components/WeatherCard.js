import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Divider,
} from "@mui/material";

function WeatherCard({ weather }) {
  return (
    <Card
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 3,
        borderRadius: 4,
        boxShadow: 5,
        bgcolor: "rgba(255,255,255,0.95)",
        textAlign: "center",
      }}
    >
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {weather.name}, {weather.sys.country}
        </Typography>

        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          {weather.weather[0].description}
        </Typography>

        <Box sx={{ my: 2 }}>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
        </Box>

        <Typography variant="h3" sx={{ fontWeight: "bold" }}>
          {Math.round(weather.main.temp)}°C
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography>🌡 Min: {Math.round(weather.main.temp_min)}°C</Typography>
        <Typography>🌡 Max: {Math.round(weather.main.temp_max)}°C</Typography>
        <Typography>💧 Humidity: {weather.main.humidity}%</Typography>
        <Typography>💨 Wind: {weather.wind.speed} m/s</Typography>
      </CardContent>
    </Card>
  );
}

export default WeatherCard;
