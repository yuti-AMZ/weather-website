const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

function getWeather(){

const city = document.getElementById("city").value;

const apiKey = "a9dbcac484045984aa5825058193c6a3";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
.then(response => {
if(!response.ok){
alert("City not found");
throw new Error("City not found");
}
return response.json();
})

.then(data => {

document.getElementById("cityName").innerText =
data.name + ", " + data.sys.country;

document.getElementById("temperature").innerText =
data.main.temp + "°C";

document.getElementById("description").innerText =
data.weather[0].description;

document.getElementById("humidity").innerText =
data.main.humidity + "%";

document.getElementById("wind").innerText =
data.wind.speed + " m/s";

document.getElementById("feels").innerText =
data.main.feels_like + "°C";

let icon = data.weather[0].icon;

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

/* Dynamic Background */

let weather = data.weather[0].main;

let body = document.body;

body.className="";

if(weather==="Clear"){
body.classList.add("sunny");
}
else if(weather==="Clouds"){
body.classList.add("cloudy");
}
else if(weather==="Rain" || weather==="Drizzle"){
body.classList.add("rain");
}
else if(weather==="Thunderstorm"){
body.classList.add("storm");
}
else if(weather==="Snow"){
body.classList.add("snow");
}

/* night detection */

if(icon.includes("n")){
body.className="";
body.classList.add("night");
}

})

.catch(error => console.log(error));

}