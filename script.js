const apiKey = 'https://api.open-meteo.com/v1/forecast';
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
    localStorage.setItem('lastCity', city);
  }
});

async function getWeather(city) {
  try {
    // Use Open-Meteo geocoding to get latitude/longitude
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      weatherInfo.innerHTML = `<p>City is not found </p>`;
      return;
    }
    const { latitude, longitude, name, country } = geoData.results[0];

    // Get weather data
    const res = await fetch(`${apiKey}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m`);
    const data = await res.json();

    const temp = data.current.temperature_2m;
    const humidity = data.current.relative_humidity_2m;

    weatherInfo.innerHTML = `
      <div class="weather-box">
        <h2>${name}, ${country}</h2>
        <p>🌡️ Temperature; ${temp} °C</p>
        <p>💧 Humidity; ${humidity}%</p>
      </div>
    `;
  } catch (error) {
    weatherInfo.innerHTML = `<p>Error fetching weather data</p>`;
  }
}

// Load last searched city
const lastCity = localStorage.getItem('lastCity');
if (lastCity) {
  cityInput.value = lastCity;
  getWeather(lastCity);
}
