
var city = "Beirut, Lebanon";
var url = "https://api.open-meteo.com/v1/forecast?latitude=33.89&longitude=35.50&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max&timezone=Asia/Beirut&forecast_days=8";

// ==========================================================================
//the mateo API returns weathercodes starting from 0 indicating clear sky to 99 indicating thunderstorm 
//so getWeatherDescription will convert this numeric code to a descriptive string
// ==========================================================================
function getWeatherDescription(code) {
    if (code === 0) return "Clear Sky ☀️";
    if (code <= 2) return "Mainly Clear 🌤️";
    if (code === 3) return "Overcast ☁️";
    if (code <= 49) return "Foggy 🌫️";
    if (code <= 59) return "Drizzle 🌦️";
    if (code <= 69) return "Rain 🌧️";
    if (code <= 79) return "Snow ❄️";
    if (code <= 82) return "Rain Showers ⛈️";
    if (code <= 86) return "Snow Showers 🌨️";
    if (code <= 99) return "Thunderstorm ⛈️";
    return "Unknown 🌡️";
}

// ==========================================================================
//the date that comes from mateo api is a string such as "2026-04-11"
//so formatDate will convert this string to a readable format such as "Friday — 11 Apr 2026"
// ==========================================================================
function formatDate(dateString) {
    var parts = dateString.split("-");
    var date = new Date(parts[0], parts[1] - 1, parts[2]);

    var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    var dayName = dayNames[date.getDay()];
    var formatted = date.getDate() + " " + monthNames[date.getMonth()] + " " + date.getFullYear();

    return dayName + " — " + formatted;
}

// ==========================================================================
// Fetch Weather Data and Display Cards
// ==========================================================================
function fetchWeather() {
    var grid = document.getElementById("weather-grid");
    var loadingMsg = document.getElementById("loading-msg");
    var errorMsg = document.getElementById("error-msg");
    var lastUpdated = document.getElementById("last-updated");

    // Reset the page before fetching
    grid.innerHTML = "";
    loadingMsg.style.display = "block";
    errorMsg.style.display = "none";

    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            // Hide loading message after data arrives
            loadingMsg.style.display = "none";

            // Loop through the 8 days and create a card for each one
            for (var i = 0; i < data.daily.time.length; i++) {

                // Get the data for this day from the API response
                var date = data.daily.time[i];//string
                var weatherCode = data.daily.weathercode[i];//number showing the weather state
                var tempMax = data.daily.temperature_2m_max[i];//number showing the maximum temperature
                var tempMin = data.daily.temperature_2m_min[i];//number showing the minimum temperature
                var precipitation = data.daily.precipitation_sum[i];//number showing the amount of precipitation
                var wind = data.daily.windspeed_10m_max[i];//number showing the maximum wind speed

                // Create a card element
                var card = document.createElement("div");
                card.className = "weather-card";

                // Fill the card with weather data using innerHTML
                card.innerHTML =
                    "<div class='weather-card-header'>" +
                    "<h3>" + formatDate(date) + "</h3>" +
                    "</div>" +
                    "<div class='card-content'>" +
                    "<p class='weather-description'>" + getWeatherDescription(weatherCode) + "</p>" +
                    "<p><strong>Location:</strong> " + city + "</p>" +
                    "<p><strong>High:</strong> " + tempMax + "°C</p>" +
                    "<p><strong>Low:</strong> " + tempMin + "°C</p>" +
                    "<p><strong>Precipitation:</strong> " + precipitation + " mm</p>" +
                    "<p><strong>Wind:</strong> " + wind + " km/h</p>" +
                    "</div>";

                // Add the card to the grid
                grid.appendChild(card);
            }

            // Show when the data was last updated
            lastUpdated.textContent = "Last updated: " + new Date().toLocaleString();
        })
        .catch(function (error) {
            // Hide loading and show error message if fetch fails
            loadingMsg.style.display = "none";
            errorMsg.style.display = "block";
            errorMsg.textContent = "Could not load weather data. Please check your connection and try again.";
            console.log("Error:", error);
        });
}

// ==========================================================================
// Page Load: Fetch Data and Set Up Refresh Button
// ==========================================================================
var refreshBtn = document.getElementById("refresh-btn");

refreshBtn.addEventListener("click", function () {
    fetchWeather();
});

// Fetch weather data on page load
fetchWeather();
