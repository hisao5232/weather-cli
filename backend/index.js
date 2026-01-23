require('dotenv').config();
const axios = require('axios');
const express = require('express'); // Expressを導入
const app = express();
const port = 3000;
const cors = require('cors');

const API_KEY = process.env.OPENWEATHER_API_KEY;
const CITIES = ['Tokyo', 'Osaka', 'Nagoya', 'Fukuoka', 'Sapporo'];

app.use(cors()); // 全てのドメインからのアクセスを許可（学習用）

// お天気データを取得する関数（結果を返すように修正）
async function getWeatherData(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ja`;
  try {
    const response = await axios.get(url);
    return {
      name: response.data.name,
      weather: response.data.weather[0].description,
      temp: response.data.main.temp,
      wind: response.data.wind.speed,
      safety: response.data.wind.speed >= 10 ? '警告: 強風' : '安全'
    };
  } catch (error) {
    return { name: city, error: '取得失敗' };
  }
}

// APIエンドポイントの設定
app.get('/api/weather', async (req, res) => {
  const results = [];
  for (const city of CITIES) {
    results.push(await getWeatherData(city));
  }
  // JSON形式でブラウザやフロントエンドに返す
  res.json(results);
});

// 特定の都市をピンポイントで取得するエンドポイント
app.get('/api/weather/:cityName', async (req, res) => {
  const city = req.params.cityName; // URLの :cityName の部分を取得
  const data = await getWeatherData(city);
  res.json(data);
});

// サーバー起動
app.listen(port, () => {
  console.log(`Weather API server listening at http://localhost:${port}`);
});
