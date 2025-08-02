import { useState } from 'react';
import "./SearchBox.css";

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState('');
  const [err, setError] = useState(false);

  const API_URL = `https://api.openweathermap.org/data/2.5/weather`;
  const API_KEY = "62487beb1f9a42fd38a7729cefc08c6c";

  const getWeatherInfo = async () => {
    try {
      const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      const jsonResponse = await response.json();

      const result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };

      return result;
    } catch (e) {
      setError(true);
    }
  };

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setCity('');
    setError(false);
    const newInfo = await getWeatherInfo();
    if (newInfo) updateInfo(newInfo);
  };

  return (
    <div className="search-box">
      <h2 className="search-title">Search for Weather</h2>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Enter city name"
          required
          value={city}
          onChange={handleChange}
          className="search-input"
        />
        <button type="submit" className="search-button">Search</button>
      </form>
      {err && (
        <p className="error-msg">⚠️ No data found for the entered city.</p>
      )}
    </div>
  );
}
