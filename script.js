function getWeather(){

let city = document.getElementById("city").value;

let apiKey = "YOUR_API_KEY";

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
.then(response => response.json())
.then(data => {

document.getElementById("weather").innerHTML =
"City: " + data.name + "<br>" +
"Temperature: " + data.main.temp + "°C <br>" +
"Weather: " + data.weather[0].main;

});

}