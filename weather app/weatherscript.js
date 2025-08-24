const apiKey ="fbf772040c213aa697cd28f3048cd7a0";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchSpace = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button")
const weatherIcon = document.querySelector(".weather-icon")

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        const errorMessage = document.querySelector(".error-message");
        
        if (!response.ok) {
            // Show error message for invalid city
            errorMessage.style.display = "block";
            document.querySelector(".weather").style.display = "none";
            return;
        }

        const data = await response.json();
        console.log(data);

        // Hide error message if valid city
        errorMessage.style.display = "none";
        //when we enter different input or city name
        document.querySelector(".city").innerHTML=data.name;
        document.querySelector(".temp").innerHTML= Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML=data.main.humidity + "%";
        document.querySelector(".wind").innerHTML=data.wind.speed +" km/h";

        if(data.weather[0].main == "Clouds"){
            weatherIcon.src ="../images/clouds.png"
        }
        else if(data.weather.main == "Clear"){
            weatherIcon.src ="../images/clear.png"
        }
        else if(data.weather.main == "Rain"){
            weatherIcon.src ="../images/rain.png"
        }
        else if(data.weather.main == "Drizzle"){
            weatherIcon.src ="../images/drizzle.png"
        }
        else if(data.weather.main == "Mist"){
            weatherIcon.src ="../images/mist.png"
        }

        document.querySelector(".weather").style.display ="block";

    } catch (error) {
        console.error(`error in fetching weather data : `,error);
    }
}

searchbtn.addEventListener("click",function(){
    checkWeather(searchSpace.value);
})