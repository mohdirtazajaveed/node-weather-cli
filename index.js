const axios = require('axios');

// Get city name from terminal
const city = process.argv[2];

if (!city) {
  console.log("Please provide a city name.");
  process.exit(1);
}

async function getWeather(city) {
  try {
    const url = `https://wttr.in/${city}?format=j1`;
    const response = await axios.get(url);

    const temp = response.data.current_condition[0].temp_C;
    const desc = response.data.current_condition[0].weatherDesc[0].value;

    console.log(`Weather in ${city}: ${temp}°C, ${desc}`);
  } catch (error) {
    console.log("Error getting weather");
  }
}

getWeather(city);