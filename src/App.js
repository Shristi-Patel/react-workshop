import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
} from "@mui/material";

// Import subprojects
import StopwatchApp from "../src/apps/StopwatchApp/App";
import WeatherApp from "../src/apps/WeatherApp/App";
import TodoApp from "../src/apps/TodoApp/App";

function Home() {
  return (
    <Container
      maxWidth="sm"
      sx={{
        textAlign: "center",
        mt: 10,
        backgroundColor: "#f5f5f5",
        p: 5,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <Typography variant="h3" gutterBottom sx={{ fontWeight: "bold" }}>
        Welcome to My Projects
      </Typography>

      <Typography variant="h5" sx={{ color: "primary.main", mt: 2 }}>
        Shristi Patel
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
        IT Student - 3rd Year
      </Typography>

      <Card sx={{ backgroundColor: "#ffffff", boxShadow: 2, p: 2 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Explore My Projects:
          </Typography>

          <Stack spacing={2}>
            <Button
              component={Link}
              to="/stopwatch"
              variant="contained"
              color="primary"
              fullWidth
            >
              Stopwatch
            </Button>
            <Button
              component={Link}
              to="/weather"
              variant="contained"
              color="secondary"
              fullWidth
            >
              Weather App
            </Button>
            <Button
              component={Link}
              to="/todo"
              variant="contained"
              color="success"
              fullWidth
            >
              To-Do List
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stopwatch" element={<StopwatchApp />} />
        <Route path="/weather" element={<WeatherApp />} />
        <Route path="/todo" element={<TodoApp />} />
      </Routes>
    </Router>
  );
}

export default App;
