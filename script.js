const apiKey = "f611fe5e0bb1f45e450b20075fbb246a";
const baseUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const InpCity = document.querySelector(".search input");
const sbut = document.querySelector(".search button");

async function checkWeather(city) {
    const response = await fetch(`${baseUrl}${city}&appid=${apiKey}`);
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather1").style.display = "none";
        setTimeout(() => {
            document.querySelector(".error").style.display = "none";
        }, 3000);
    } else {
        document.querySelector(".error").style.display = "none";
        const data = await response.json();
        const weathericon = document.querySelector(".weathericon");

        if (data.weather[0].main == "Clouds") {
            weathericon.src = "images/clouds.png";
        } else if (data.weather[0].main == "Clear") {
            weathericon.src = "images/clear.png";
        } else if (data.weather[0].main == "Snow") {
            weathericon.src = "images/snow.png";
        } else if (data.weather[0].main == "Rain") {
            weathericon.src = "images/rain.png";
        } else if (data.weather[0].main == "Dizzle") {
            weathericon.src = "images/dizzle.png";
        } else if (data.weather[0].main == "Mist") {
            weathericon.src = "images/mist.png";
        }

        document.querySelector(".city").textContent = data.name;
        document.querySelector(".temp").textContent = Math.round(data.main.temp) + "°";
        document.querySelector(".hno").textContent = data.main.humidity + " %";
        document.querySelector(".wno").textContent = Math.round(data.wind.speed) + " km/hr";
        document.querySelector(".weather1").style.display = "block";
    }
}
sbut.addEventListener("click", () => {
    const cityName = InpCity.value.trim();
    if (cityName === "") {
        document.querySelector(".enter").style.display = "block";
        document.querySelector(".error").style.display = "none";
        document.querySelector(".weather1").style.display = "none";
        setTimeout(() => {
            document.querySelector(".enter").style.display = "none";
        }, 3000)
    } else {
        document.querySelector(".enter").style.display = "none";
        checkWeather(cityName);
    }
});
