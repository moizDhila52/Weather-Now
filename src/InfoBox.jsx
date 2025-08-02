import "./InfoBox.css";

export default function InfoBox({ info }) {
  return (
    <div className="info-box-container">
      <div className="weather-card">
        <img
          src="https://www.rochesterfirst.com/wp-content/uploads/sites/66/2021/04/sky-1107579_1920.jpg"
          alt={info.city}
          className="weather-image"
        />
        <div className="weather-content">
          <h2 className="city-name">{info.city}</h2>
          <p>Feels like: {info.feelsLike}&deg;C</p>
          <p>Temperature: {info.temp}&deg;C</p>
          <p>Max: {info.tempMax}&deg;C</p>
          <p>Min: {info.tempMin}&deg;C</p>
          <p>Humidity: {info.humidity}</p>
          <p>
            The weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C.
          </p>
        </div>
      </div>
    </div>
  );
}
