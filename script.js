const apiKey = "a9dbcac484045984aa5825058193c6a3"; // replace with your API key
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

const weatherBox = document.getElementById("weather-box");
const weatherIcon = weatherBox.querySelector(".weather-icon");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weather-description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const feelsLike = document.getElementById("feels-like");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

cityInput.addEventListener("keypress", e => {
  if (e.key === "Enter") searchBtn.click();
});

async function fetchWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    updateWeather(data);
  } catch (err) {
    alert(err.message);
  }
}

function updateWeather(data) {
  const { temp, feels_like, humidity: hum } = data.main;
  const { speed } = data.wind;
  const weatherMain = data.weather[0].main.toLowerCase();

  temperature.textContent = `${Math.round(temp)}°C`;
  feelsLike.textContent = `${Math.round(feels_like)}°C`;
  humidity.textContent = `${hum}%`;
  windSpeed.textContent = `${speed} km/h`;
  weatherDescription.textContent = data.weather[0].description;

  // Reset body class
  document.body.className = "";

  // Change background + icon dynamically
  switch (weatherMain) {
    case "clear":
      document.body.classList.add("sunny");
      weatherIcon.className = "weather-icon fas fa-sun";
      break;
    case "clouds":
      document.body.classList.add("cloudy");
      weatherIcon.className = "weather-icon fas fa-cloud";
      break;
    case "rain":
    case "drizzle":
      document.body.classList.add("rain");
      weatherIcon.className = "weather-icon fas fa-cloud-showers-heavy";
      break;
    case "thunderstorm":
      document.body.classList.add("storm");
      weatherIcon.className = "weather-icon fas fa-bolt";
      break;
    case "snow":
      document.body.classList.add("snow");
      weatherIcon.className = "weather-icon fas fa-snowflake";
      break;
    default:
      document.body.classList.add("night");
      weatherIcon.className = "weather-icon fas fa-moon";
      break;
  }

  // Optional: dynamically update card colors to match background
  const boxes = document.querySelectorAll(".box");
  boxes.forEach(box => {
    box.style.background = "rgba(255,255,255,0.15)";
    box.style.backdropFilter = "blur(12px)";
    box.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
  });
}