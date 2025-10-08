// Replace with your actual OpenWeatherMap API key
const weatherApiKey = 'YOUR_OPENWEATHERMAP_API_KEY';
const city = 'Geelong';

// Fetch weather data
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherApiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
        const weatherInfo = document.getElementById('weather-info');
        weatherInfo.innerHTML = `
            <p><strong>Location:</strong> ${data.name}</p>
            <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
            <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        `;
    })
    .catch(error => {
        document.getElementById('weather-info').innerHTML = '<p>Unable to load weather data.</p>';
        console.error('Weather API error:', error);
    });

// Fetch joke from JokeAPI
fetch('https://v2.jokeapi.dev/joke/Any?safe-mode')
    .then(response => response.json())
    .then(data => {
        const jokeInfo = document.getElementById('joke-info');
        if (data.type === 'single') {
            jokeInfo.innerHTML = `<p>${data.joke}</p>`;
        } else {
            jokeInfo.innerHTML = `<p>${data.setup}</p><p><em>${data.delivery}</em></p>`;
        }
    })
    .catch(error => {
        document.getElementById('joke-info').innerHTML = '<p>Unable to load joke.</p>';
        console.error('Joke API error:', error);
    });
