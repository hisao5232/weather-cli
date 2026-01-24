import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);

  // VPSのAPIからデータを取得する関数
  const fetchWeather = async () => {
    try {
      // あなたのVPSのIPアドレスを指定
      const response = await fetch('https://api-weather.go-pro-world.net/api/weather');
      const data = await response.json();
      console.log("取得したデータ:", data);
      setWeatherData(data);
      setLoading(false);
    } catch (error) {
      console.error("API取得エラー:", error);
      setLoading(false);
    }
  };

  // 画面が表示された時に一度だけ実行
  useEffect(() => {
    fetchWeather();
  }, []);

  if (loading) return <div>データを読み込み中...</div>;

  return (
    <div className="App">
      <h1>現場付近の風速チェック</h1>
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
      <button onClick={fetchWeather}>最新の状態に更新</button>
    </div>
  )
}

export default App
