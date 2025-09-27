import React, { useState } from "react";
import { Box, TextField, Button } from "@mui/material";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() !== "") {
      onSearch(city);
      setCity("");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        gap: 2,
        justifyContent: "center",
        mb: 4,
      }}
    >
      <TextField
        label="Enter city name"
        variant="outlined"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        sx={{
          flex: 1,
          bgcolor: "white",
          borderRadius: 2,
        }}
      />
      <Button
        type="submit"
        variant="contained"
        size="large"
        sx={{
          borderRadius: "30px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        Search
      </Button>
    </Box>
  );
}

export default SearchBar;
