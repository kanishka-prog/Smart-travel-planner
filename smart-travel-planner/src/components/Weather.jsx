import { useState } from 'react'
import { WEATHER_DATA } from '../data/destinations'
import './Weather.css'

const Weather = () => {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY = 'db96f3b29a2e63a5f0bdfed7e64876f1'

  const fetchWeather = async () => {
    if (!city.trim()) return
    setLoading(true)
    setError('')
    setWeather(null)

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      const data = await response.json()

      if (data.cod !== 200) {
        setError('City not found. Please try again.')
      } else {
        setWeather(data)
      }
    } catch (err) {
      setError('Something went wrong. Check your internet.')
    }

    setLoading(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') fetchWeather()
  }

  return (
    <section className="weather-page">
      <h2 className="weather-title">☁️ Weather Info</h2>
      <p className="weather-sub">
        Search real-time weather for any city in the world
      </p>

      {/* Search Box */}
      <div className="weather-search">
        <input
          type="text"
          placeholder="Enter city name... (e.g. Mumbai, London)"
          value={city}
          onChange={e => setCity(e.target.value)}
          onKeyDown={handleKey}
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="weather-loading">Fetching weather... ⏳</p>
      )}

      {/* Error */}
      {error && (
        <p className="weather-error">❌ {error}</p>
      )}

      {/* Live Result from API */}
      {weather && (
        <div className="weather-result">
          <div className="weather-main">
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="icon"
              className="weather-icon"
            />
            <div className="weather-info">
              <h3>{weather.name}, {weather.sys.country}</h3>
              <p className="weather-temp">{Math.round(weather.main.temp)}°C</p>
              <p className="weather-desc">{weather.weather[0].description}</p>
            </div>
          </div>

          <div className="weather-details">
            <div className="detail-card">
              <span>💧 Humidity</span>
              <strong>{weather.main.humidity}%</strong>
            </div>
            <div className="detail-card">
              <span>💨 Wind Speed</span>
              <strong>{weather.wind.speed} m/s</strong>
            </div>
            <div className="detail-card">
              <span>🌡️ Feels Like</span>
              <strong>{Math.round(weather.main.feels_like)}°C</strong>
            </div>
            <div className="detail-card">
              <span>👁️ Visibility</span>
              <strong>{(weather.visibility / 1000).toFixed(1)} km</strong>
            </div>
          </div>
        </div>
      )}

      {/* Popular Destinations - Static Data */}
      <h3 className="popular-title">🌍 Popular Destinations Weather</h3>
      <div className="popular-grid">
        {WEATHER_DATA.map(w => (
          <div
            className="popular-card"
            key={w.city}
            onClick={() => setCity(w.city)}
          >
            <div className="popular-icon">{w.icon}</div>
            <div className="popular-city">{w.city}</div>
            <div className="popular-temp">{w.temp}°C</div>
            <div className="popular-desc">{w.desc}</div>
            <div className="popular-meta">
              💧 {w.humidity} &nbsp; 💨 {w.wind}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Weather