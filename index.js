require('dotenv').config();
const axios = require('axios');
const chalk = require('chalk'); // 色付けライブラリ

const API_KEY = process.env.OPENWEATHER_API_KEY;

// 1. チェックしたい都市を配列（Array）にする
const CITIES = ['Tokyo', 'Osaka', 'Nagoya', 'Fukuoka', 'Sapporo'];

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ja`;

  try {
    const response = await axios.get(url);
    const data = response.data;
    const windSpeed = data.wind.speed;

    console.log(`\n地点: ${chalk.cyan.bold(data.name)} / 天気: ${data.weather[0].description}`);
    
    // 2. 風速に応じた色付けと警告
    if (windSpeed >= 10) {
      // 10m/s以上は赤色で太字
      console.log(chalk.red.bold(`  ⚠️  強風警告: ${windSpeed} m/s - 高所作業中止！`));
    } else if (windSpeed >= 5) {
      // 5m/s以上は黄色
      console.log(chalk.yellow(`  ⚠️  注意: ${windSpeed} m/s - 飛散防止確認。`));
    } else {
      // それ以下は緑色
      console.log(chalk.green(`  ✅  穏やか: ${windSpeed} m/s - 作業適正。`));
    }

  } catch (error) {
    console.error(chalk.red(`${city}の取得に失敗しました: ${error.message}`));
  }
}

// 3. 配列の中身を一つずつ実行する（非同期処理のループ）
async function main() {
  console.log(chalk.inverse.bold('\n --- 現場付近の風速一括チェック --- '));
  
  for (const city of CITIES) {
    await getWeather(city);
  }
  
  console.log(chalk.inverse.bold('\n ------------------------------ '));
}

main();
