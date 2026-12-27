
import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { getWeather } from "../services/weatherApi";

function SearchBox({ onWeatherChange }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      setError("");
      setLoading(true);

      const data = await getWeather(city.trim());
      onWeatherChange(data);
      setCity("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <TextField
          label="Enter City Name"
          variant="outlined"
          value={city}
          onChange={handleChange}
          className="search-input"
          fullWidth
        />

        <Button
          type="submit"
          variant="contained"
          className="search-button"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </Button>
      </form>

      {loading && (
        <p className="loading-message">
          Fetching weather data...
        </p>
      )}

      {error && (
        <p className="error-message">{error}</p>
      )}
    </div>
  );
}

export default SearchBox;
