import { useState, useEffect, useCallback } from 'react'
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null); // 更新日時用の状態

  // APIからデータを取得する関数
  const fetchWeather = useCallback(async () => {
    try {
      const response = await fetch('https://api-weather.go-pro-world.net/api/weather');
      const data = await response.json();
      setWeatherData(data);
      setLastUpdated(new Date()); // 現在時刻を保存
      setLoading(false);
    } catch (error) {
      console.error("API取得エラー:", error);
      setLoading(false);
    }
  }, []);

  // 画面表示時と、その後の自動更新（5分おき）
  useEffect(() => {
    fetchWeather(); // 初回実行

    const intervalId = setInterval(() => {
      console.log("自動更新を実行中...");
      fetchWeather();
    }, 300000); // 300,000ミリ秒 = 5分

    return () => clearInterval(intervalId); // コンポーネントが消える時にタイマーを掃除
  }, [fetchWeather]);

  if (loading) return <div className="loading">Loading Weather Data...</div>;

  return (
    <div className="App">
      <header>
        <h1>Weather-CLI</h1>
        {lastUpdated && (
          <p className="last-updated">
            Last Updated: {lastUpdated.toLocaleTimeString('ja-JP')}
          </p>
        )}
      </header>

      <div className="weather-container">
        {weatherData.map((city, index) => (
          <div key={index} className={`card ${city.wind >= 10 ? 'danger' : ''}`}>
            <h2>{city.name}</h2>
            <p>天気: {city.weather}</p>
            <p>気温: {city.temp} ℃</p>
            <p className="wind">風速: {city.wind} m/s</p>
            <p className="status">判定: {city.safety}</p>
          </div>
        ))}
      </div>
      
      <div className="controls">
        <button onClick={fetchWeather}>Manual Refresh</button>
      </div>
    </div>
  )
}

export default App
