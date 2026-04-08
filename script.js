const apiKey = "8892d368493ad034874a8d73d42e1636";

// 🌦️ GET CURRENT WEATHER
async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (city === "") {
    alert("Please enter city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    document.getElementById("cityName").innerText = "Loading...";

    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    if (data.cod != 200) {
      alert(data.message);
      return;
    }

    // 🌤 ICON
    const icon = data.weather[0].icon;
    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${icon}@2x.png`;

    // 📊 MAIN DATA
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = `${data.main.temp}°C`;
    document.getElementById("desc").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText =
      `💧 ${data.main.humidity}%`;
    document.getElementById("wind").innerText =
      `🌬 ${data.wind.speed} km/h`;

    // 🌈 BACKGROUND CHANGE
    setBackground(data.weather[0].description.toLowerCase());

    // 🌦️ GET FORECAST
    getForecast(city);

    // clear input
    document.getElementById("cityInput").value = "";

  } catch (error) {
    console.log(error);
    alert("Error fetching data");
  }
}

// 🌈 BACKGROUND FUNCTION
function setBackground(weather) {
  if (weather.includes("cloud")) {
    document.body.style.background =
      "linear-gradient(135deg, #757F9A, #D7DDE8)";
  } 
  else if (weather.includes("rain")) {
    document.body.style.background =
      "linear-gradient(135deg, #373B44, #4286f4)";
  } 
  else if (weather.includes("clear")) {
    document.body.style.background =
      "linear-gradient(135deg, #f7971e, #ffd200)";
  } 
  else {
    document.body.style.background =
      "linear-gradient(135deg, #667eea, #764ba2)";
  }
}

// 🌦️ GET FORECAST (5 DAYS)
async function getForecast(city) {
  const url =
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const container = document.getElementById("forecastContainer");
    container.innerHTML = "";

    // every 8th item = next day
    for (let i = 0; i < data.list.length; i += 8) {
      const item = data.list[i];

      const date = new Date(item.dt_txt).toLocaleDateString();
      const temp = item.main.temp;
      const icon = item.weather[0].icon;

      const card = document.createElement("div");
      card.className = "forecast-card";

      card.innerHTML = `
        <p>${date}</p>
        <img src="https://openweathermap.org/img/wn/${icon}.png">
        <p>${temp}°C</p>
      `;

      container.appendChild(card);
    }

  } catch (error) {
    console.log(error);
  }
}

// ⌨️ ENTER KEY SUPPORT
document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    getWeather();
  }
});