const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const weather = document.getElementById('weather');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const loading = document.getElementById('loading');
const weatherInfo = document.querySelector('.weather-info');

searchBtn.addEventListener('click',()=>{
    const city = cityInput.value
   if (city)
    fetchWeather(city);
});

async function fetchWeather(city) {
    const url = `https://wttr.in/${city}?format=j1`;

    try{
        loading.style.display = 'block';
        const response = await fetch(url);

      if(!response.ok){
        throw new Error('city Not Found')
      }

      const data = await response.json();
      displayWeather(data);
      loading.style.display = 'none';

    } catch (error) {
        loading.innerHTML = 'something went wrong, try later';
        console.log(error.message);
    }
}

function displayWeather(data){
    const currentcondition = data.current_condition[0];
    cityName.textContent = data.nearest_area[0].areaName[0].value;
    temperature.textContent = `Temperature: ${currentcondition.temp_C}C`;
    weather.textContent = `Weather:${currentcondition.weatherDesc[0].value}`;
    humidity.textContent = `Humidity:${currentcondition.humidity}%`;
    wind.textContent = `Wind Speed:${currentcondition.windspeedkmph}km/h`;
    weatherInfo.style.display = 'block';
}