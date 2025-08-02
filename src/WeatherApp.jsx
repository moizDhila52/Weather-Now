import { useState } from "react";
import "./index.css";
import "./WeatherApp.css"; // custom styles for layout
import SearchBox from "./SearchBox.jsx";
import InfoBox from "./InfoBox.jsx";

export default function WeatherApp() {
  const [weatherInfo, setInfo] = useState({
    city: "Dahod",
    feelsLike: 34.45,
    humidity: 65,
    temp: 30.26,
    tempMax: 30.26,
    tempMin: 30.26,
    weather: "overcast clouds",
  });

  const updateInfo = (newInfo) => {
    setInfo(newInfo);
  };

  return (
    <div className="app-container">
      <h1 className="title">🌦️ Weather App</h1>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
