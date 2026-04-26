import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const fetchWeather = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/weather/${city}`);
      setData(res.data);
    } catch (err) {
      alert("Error fetching data");
    }
  };

  return (
    <div className="app">

      {/* 🔷 Navbar */}
      <nav className="navbar">
        <div className="logo">CropCast</div>
        <div className="nav-links">
          <span>Home</span>
          <span>About</span>
        </div>
      </nav>

      {/* 🔷 Main Section */}
      <div className="main">
        <h1>Crop Recommendation System</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeather}>Check</button>
        </div>

        {/* 🔷 Result Card */}
        {data && (
          <div className="card">
            <h2>{data.city}</h2>
            <p>🌡 Temp: {data.temp} °C</p>
            <p>💧 Humidity: {data.humidity}%</p>
            <p>🌥 {data.condition}</p>
            <h3>{data.recommendation}</h3>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;