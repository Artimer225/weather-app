import './styles.css';

const searchContainer = document.querySelector('#search');
const searchInput = document.querySelector('#searchQuery')
const submitButton = document.querySelector('#submitQuery');
const retrieveButton = document.querySelector('#retrieveQuery')

const apiKey = '9Y29YCLAH2WBFDLBHDA6AX9PM'

async function getDailyWeather(city) {
    const url =  `https://weather.visualcrossing.com/VisualCrossingWebServices` +
        `/rest/services/timeline/${city}?unitGroup=metric&key=${apiKey}&contentType=json`
    try {
        const weather = await fetch(url);
        return await weather.json();
    } catch (error) {
        throw new Error(`Response status: ${error.status}`)
    }
}




submitButton.addEventListener('click', async (e) => {
    const cityName = searchInput.value.trim();
    if (!cityName) {
        console.log('Enter valid city name')
        return
    }

    try {
        const weather = await getDailyWeather(cityName)
        localStorage.setItem('weatherDays', JSON.stringify(weather.days))
    } catch (error) {
        throw new Error(`Something went wrong... ${error.status}`)
    }
})

retrieveButton.addEventListener('click', e => {
    console.log(JSON.parse(localStorage.getItem('weatherDays')))
})


