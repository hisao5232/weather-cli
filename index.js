require('dotenv').config(); // これで .env の内容が読み込まれます
const axios = require('axios');

// process.env.変数名 でアクセスできます
const API_KEY = process.env.OPENWEATHER_API_KEY;
// 引数があればそれを使い、なければデフォルトで 'Tokyo' にする
const CITY = process.argv[2] || 'Tokyo';
const url = `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric&lang=ja`;

async function getWeather() {
  try {
    const response = await axios.get(url);
    const data = response.data;

    console.log(`\n=== ${data.name} のお天気報告 ===`);
    console.log(`天気: ${data.weather[0].description}`);
    console.log(`気温: ${data.main.temp} ℃`);
    console.log(`湿度: ${data.main.humidity} %`);
    console.log(`風速: ${data.wind.speed} m/s`);
    console.log(`===========================\n`);

  } catch (error) {
    if (error.response && error.response.status === 401) {
      console.error('エラー: APIキーが無効です。有効化に数時間かかる場合があります。');
    } else {
      console.error('データの取得に失敗しました:', error.message);
    }
  }
}

getWeather();