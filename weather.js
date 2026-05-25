const fs = require('fs');
const path = require('path');
const axios = require('axios');

const schemaPath = path.join(__dirname, 'schema-template.json');
const raw = fs.readFileSync(schemaPath, 'utf8');
const schema = JSON.parse(raw);

async function getWeather(city) {
  if (!city) throw new Error('city is required');
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
  const res = await axios.get(url, { headers: { 'User-Agent': 'weather-builder-skill' } });
  const data = res.data || {};
  const curr = (data.current_condition && data.current_condition[0]) || {};

  const out = {
    city: city,
    temp_C: curr.temp_C != null ? Number(curr.temp_C) : null,
    temp_F: curr.temp_F != null ? Number(curr.temp_F) : null,
    condition: (curr.weatherDesc && curr.weatherDesc[0] && curr.weatherDesc[0].value) || null,
    humidity: curr.humidity != null ? Number(curr.humidity) : null,
    wind_kmph: curr.windspeedKmph != null ? Number(curr.windspeedKmph) : null,
    observation_time: curr.observation_time || null
  };

  // Ensure output follows schema keys
  const result = {};
  for (const key of Object.keys(schema)) {
    result[key] = out[key] !== undefined ? out[key] : null;
  }
  return result;
}

module.exports = { getWeather };
