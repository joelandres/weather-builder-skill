require('dotenv').config();
const { getWeather } = require('./weather');

const city = process.argv.slice(2).join(' ');
if (!city) {
  console.error('Usage: node index.js <city>');
  process.exit(1);
}

(async () => {
  try {
    const w = await getWeather(city);
    const tempC = w.temp_C != null ? `${w.temp_C}°C` : 'N/A';
    const tempF = w.temp_F != null ? `${w.temp_F}°F` : 'N/A';
    const cond = w.condition || 'Unknown';
    console.log(`${w.city} — ${tempC} (${tempF}), ${cond}`);
  } catch (err) {
    console.error('Error fetching weather:', err.message);
    process.exit(2);
  }
})();
