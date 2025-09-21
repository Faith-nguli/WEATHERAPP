// script.js
const apiKey = "1b9ee1de46e5b6acbcde588341170fa8";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const loader = document.getElementById("loader");

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") getWeather();
});

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    showMessage("⚠️ Please enter a city name!");
    return;
  }

  showLoader();

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("❌ City not found");

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showMessage(error.message);
  } finally {
    hideLoader();
    cityInput.value = "";
  }
}

function displayWeather(data) {
  const { name, main, weather, wind } = data;
  weatherInfo.style.display = "block";

  weatherInfo.innerHTML = `
    <h2>${name}</h2>
    <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="Weather icon">
    <p><strong>${main.temp}°C</strong> | ${weather[0].description}</p>
    <p>💧 Humidity: ${main.humidity}%</p>
    <p>🌬️ Wind: ${wind.speed} m/s</p>
  `;
}

function showMessage(msg) {
  weatherInfo.style.display = "block";
  weatherInfo.innerHTML = `<p style="color:red;">${msg}</p>`;
}

function showLoader() {
  loader.style.display = "block";
  weatherInfo.style.display = "none";
}

function hideLoader() {
  loader.style.display = "none";
}
