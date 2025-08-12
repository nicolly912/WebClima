const apiKey = "e6414154ca7d420e9fd184944251208"; 

//Umidade, Pressão, Indice UV, Vento, sensação, visibilidade 


const weatherResult = document.getElementById("weather-result");
const errorMessage = document.getElementById("error-message");
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    }
});

async function getWeather(city) {
    try {
        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no&lang=pt`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Cidade não encontrada");
        }

        const data = await response.json();

        document.getElementById("city-name").innerText = `${data.location.name} - ${data.location.country}`;
        document.getElementById("local-time").innerText = data.location.localtime;
        document.getElementById("weather-icon").src = data.current.condition.icon;
        document.getElementById("weather-icon").alt = data.current.condition.text;
        document.getElementById("temperature").innerText = `${data.current.temp_c}°C`;
        document.getElementById("condition").innerText = data.current.condition.text;
        document.getElementById("feels-like").innerText = `${data.current.feelslike_c}°C`;
        document.getElementById("humidity").innerText = `${data.current.humidity}%`;
        document.getElementById("wind-speed").innerText = `${data.current.wind_kph} km/h`;
        document.getElementById("pressure").innerText = `${data.current.pressure_mb} mb`;
        document.getElementById("visibility").innerText = `${data.current.vis_km} km`;
        document.getElementById("uv-index").innerText = data.current.uv;

        weatherResult.classList.remove("hidden");
        errorMessage.classList.add("hidden");

    } catch (error) {
        weatherResult.classList.add("hidden");
        errorMessage.classList.remove("hidden");
        errorMessage.querySelector("p").innerText = "Cidade não encontrada. Tente novamente.";
        console.error(error);
    }
}

/*const cidadeInput = document.getElementById("city-input");
const botao = document.getElementById("search-btn");
const clima = document.getElementById("weather-result");
const errorMessage = document.getElementById9("error-message");

botao.addEventListener("click", () => {
    const city = cidadeInput.value.trim();
    if (city) {
        getWeather(city);
    }
});

async function getWeather(city) {
    try {
        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no&lang=pt`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Cidade não encontrada");

        const data = await response.json();

        document.getElementById("city-name").innerText = `${data.location.name} - ${data.location.country}`;
        document.getElementById("local-time").innerText = data.location.localtime;
        document.getElementById("weather-icon").src = data.current.condition.icon;
        document.getElementById("temperature").innerText = `${data.current.temp_c}°C`;
        document.getElementById("condition").innerText = data.current.condition.text;
        document.getElementById("feels-like").innerText = `${data.current.feelslike_c}°C`;
        document.getElementById("humidity").innerText = `${data.current.humidity}%`;
        document.getElementById("wind-speed").innerText = `${data.current.wind_kph} km/h`;
        document.getElementById("pressure").innerText = `${data.current.pressure_mb} mb`;
        document.getElementById("visibility").innerText = `${data.current.vis_km} km`;
        document.getElementById("uv-index").innerText = data.current.uv;

        clima.classList.remove("hidden");
        errorMessage.classList.add("hidden");

    } catch (error) {
        clima.classList.add("hidden");
        errorMessage.classList.remove("hidden");
    }
}*/