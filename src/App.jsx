import { useState } from "react";
import axios from "axios";
import "./App.css";
import WeatherChart from "./components/WeatherChart";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [aqi, setAqi] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const API_KEY = "1e6cff2ca782ae07fed8c8389f4fca78";

  const getAQI = async (lat, lon) => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      );

      setAqi(res.data.list[0].main.aqi);
    } catch (error) {
      console.log(error);
    }
  };

  const getForecast = async (cityName) => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      const dailyForecast = res.data.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );

      setForecast(dailyForecast);
      setHourly(res.data.list);
    } catch (error) {
      console.log("Forecast Error:", error);
    }
  };

  const getWeather = async () => {
    if (!city) return;

    setLoading(true);

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(res.data);
      setHistory((prev) =>
  [city, ...prev.filter((c) => c !== city)]
    .slice(0, 5)
);

      getAQI(
        res.data.coord.lat,
        res.data.coord.lon
      );

      getForecast(city);
    } catch (error) {
      console.log(error);
      alert("City not found!");
    }

    setLoading(false);
  };

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const res = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
          );

          setWeather(res.data);

          getAQI(
            res.data.coord.lat,
            res.data.coord.lon
          );

          getForecast(res.data.name);
        } catch (error) {
          console.log(error);
          alert("Unable to fetch location weather");
        }
      },
      () => {
        alert("Location access denied!");
      }
    );
  };

  return (
    <div className={darkMode ? "container dark" : "container"}>
      <h1>🌦 Weather App</h1>
      <p className="datetime">
        {new Date().toLocaleString()}
      </p>

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            getWeather();
          }
        }}
      />

      <button onClick={getWeather}>
        {loading ? "Loading..." : "Search"}
      </button>

      <button
        onClick={getCurrentLocation}
        style={{ marginLeft: "10px" }}
      >
        📍 My Location
      </button>
      <button
  onClick={() =>
    weather &&
    setFavorites([
      ...new Set([
        ...favorites,
        weather.name,
      ]),
    ])
  }
  style={{ marginLeft: "10px" }}
>
  ⭐ Add Favorite
</button>




    

      <div className="main-layout">

        {/* LEFT SIDE */}
        <div className="left-panel">

          {weather && (
            <div className="weather-card">
             
              <img
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                alt="Weather Icon"
              />

              <h2>
                {weather.name}, {weather.sys.country}
              </h2>

              <h3>{Math.round(weather.main.temp)}°C</h3>

              <p>
                <strong>Feels Like:</strong>{" "}
                {Math.round(weather.main.feels_like)}°C
              </p>

              <p>
                <strong>Min Temp:</strong>{" "}
                {Math.round(weather.main.temp_min)}°C
              </p>

              <p>
                <strong>Max Temp:</strong>{" "}
                {Math.round(weather.main.temp_max)}°C
              </p>

              <div className="weather-details">

  <p>
    <strong>Humidity:</strong> {weather.main.humidity}%
  </p>

  <p>
    <strong>Wind:</strong> {weather.wind.speed} m/s
  </p>

  <p>
    <strong>Pressure:</strong> {weather.main.pressure} hPa
  </p>

  <p>
    <strong>Visibility:</strong> {weather.visibility / 1000} km
  </p>

  <p>
    <strong>AQI:</strong> {aqi || "N/A"}
  </p>

  <p>
    <strong>Sunrise:</strong>{" "}
    {new Date(
      weather.sys.sunrise * 1000
    ).toLocaleTimeString()}
  </p>

  <p>
    <strong>Condition:</strong>{" "}
    {weather.weather[0].description}
  </p>

  <p>
    <strong>Sunset:</strong>{" "}
    {new Date(
      weather.sys.sunset * 1000
    ).toLocaleTimeString()}
  </p>

 </div>
 </div>
 )}



 </div>

 {/* RIGHT SIDE */}
 <div className="right-panel">

          {forecast.length > 0 && (
            <>
              <div className="chart-container">
                <WeatherChart forecast={forecast} />
              </div>

              <div className="forecast-section">

               

                <h2 className="forecast-title">
                  📅 5-Day Forecast
                </h2>

                <div className="forecast-container">

                  {forecast.map((day, index) => (
                    <div
                      key={index}
                      className="forecast-card"
                    >
                      <h4>
                        {new Date(day.dt_txt).toLocaleDateString(
                          "en-US",
                          {
                            weekday: "short",
                          }
                        )}
                      </h4>

                      <img
                        src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                        alt="forecast"
                      />

                      <p>
                        {Math.round(day.main.temp)}°C
                      </p>

                      <p>
                        {day.weather[0].main}
                      </p>
                    </div>
                    
                  ))}

                </div>

              </div>
            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default App;