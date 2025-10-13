import './styles.css';

const content = document.querySelector('#content')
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

const appendCurrentWeather = (container) => {
    const currentWeather = document.createElement('div');
    currentWeather.id = 'currentWeather';

    const currentTitleContainer = document.createElement('div')
    currentTitleContainer.id = 'currentTitle'
    const currentTitle = document.createElement('p')
    currentTitle.id = 'currentTitle'
    currentTitle.innerText = 'CURRENT WEATHER'
    const currentTime = document.createElement('p')
    currentTime.id = 'currentTime'
    currentTitleContainer.appendChild(currentTitle)
    currentTitleContainer.appendChild(currentTime)

    const currentForecastContainer = document.createElement('div');
    currentForecastContainer.id = 'currentForecastContainer'

    const currentTempContainer = document.createElement('div');
    currentTempContainer.id = 'currentTempContainer';
    const currentWeatherIcon = document.createElement('div')
    const currentMainData = document.createElement('div')
    currentMainData.id = 'currentMainData';
    const currentTemp = document.createElement('p')
    const currentTempFeelsLike = document.createElement('p')
    const currentWeatherDesc = document.createElement('p')
    currentMainData.appendChild(currentTemp);
    currentMainData.appendChild(currentTempFeelsLike);
    currentMainData.appendChild(currentWeatherDesc);

    const currentAuxData = document.createElement('div');
    currentAuxData.id = 'currentAuxData';

    const currentWindContainer = document.createElement('div');
    currentWindContainer.id = 'currentWindContainer'
    currentWindContainer.className = 'auxData'
    const currentWindText = document.createElement('p')
    currentWindText.innerText = 'Wind'
    const currentWind = document.createElement('p')
    currentWind.id = 'currentWind'
    currentWindContainer.appendChild(currentWindText)
    currentWindContainer.appendChild(currentWind)

    const currentWindGustContainer = document.createElement('div');
    currentWindGustContainer.id = 'currentWindContainer'
    currentWindGustContainer.className = 'auxData'
    const currentWindGustText = document.createElement('p');
    currentWindGustText.innerText = 'Wind Gusts'
    const currentWindGust = document.createElement('p')
    currentWindGust.id = 'currentWindGust'
    currentWindGustContainer.appendChild(currentWindGustText)
    currentWindGustContainer.appendChild(currentWindGust)

    const currentPrecipProbContainer = document.createElement('div');
    currentPrecipProbContainer.id = 'currentPrecipProbContainer'
    currentPrecipProbContainer.className = 'auxData'
    const currentPrecipProbText = document.createElement('p');
    currentPrecipProbText.innerText = 'Precipitation'
    const currentPrecipProb = document.createElement('p')
    currentPrecipProbContainer.appendChild(currentPrecipProbText)
    currentPrecipProbContainer.appendChild(currentPrecipProb)

    currentAuxData.appendChild(currentWindContainer)
    currentAuxData.appendChild(currentWindGustContainer)
    currentAuxData.appendChild(currentPrecipProbContainer)

    currentForecastContainer.appendChild(currentWeatherIcon)
    currentForecastContainer.appendChild(currentMainData)
    currentTempContainer.appendChild(currentForecastContainer)
    currentTempContainer.appendChild(currentAuxData)

    currentWeatherIcon.id = 'currentWeatherIcon'
    currentTemp.id = 'currentTemp'
    currentTempFeelsLike.id = 'currentTempFeelsLike'
    currentWeatherDesc.id = 'currentWeatherDesc'
    currentWind.id = 'currentWind'
    currentPrecipProb.id = 'currentPrecipProb'

    currentWeather.appendChild(currentTitleContainer)
    currentWeather.appendChild(currentTempContainer)

    container.appendChild(currentWeather)
}
appendCurrentWeather(content)

const nextWeather = document.createElement('div');
nextWeather.id = 'nextWeather';

const conditionsCheck = (el, weatherCond) => {
    if (weatherCond.split(', ').length === 2) {
        let [first, second] = weatherCond.split(', ');
        second = second.toLowerCase()
        el.innerText =  `${first}, ${second}`
    } else {
        el.innerText = weatherCond
    }
}

// check if feelslike temp is similar to the real temp; if so, return only the temp
const temperatureCheck = (el, weatherTemp) => {
    const temp = weatherTemp[0];
    const feelslike = weatherTemp[1];
    let dif = temp - feelslike
    if (dif > 1) {
        el.innerText = `${temp} (${feelslike})°C`
    } else {
        el.innerText = `${temp}°C`
    }
}

const gustsCheck = (el, weatherGusts) => {
    return weatherGusts ? el.innerText = `${weatherGusts} m/s` : el.innerText = 'None'
}

const precipitationCheck = (el, weatherPrecip) => {
    let precip = weatherPrecip[0] ? weatherPrecip[0] : 0;
    precip = Math.round(precip * 10) / 10
    const precipprob = weatherPrecip[1] ? weatherPrecip[1] : 0;
    el.innerText = `${precip} mm | ${precipprob}%`
}

const dateTransform = (el, datetime) => {
    const dayName = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
    ]
    const monthNames = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
    ]

    const date = new Date(`${datetime}`)
    const day = date.getDay();
    const month = date.getMonth();
    el.innerText = `${dayName[day]} ${date.getDate()} ${monthNames[month]}`
}

const appendPartWeather = (partWeatherContainer) => {
    const partWeatherIcon = document.createElement('div');
    partWeatherIcon.className = 'partWeatherIcon';

    const partWeatherDesc = document.createElement('div')
    partWeatherDesc.className = 'partWeatherDesc';

    const weatherCond = document.createElement('p');
    weatherCond.className = 'partWeatherText';

    const weatherTemp = document.createElement('p');
    weatherTemp.className = 'partWeatherText';

    const weatherWind = document.createElement('p');
    weatherWind.className = 'partWeatherText';

    const weatherPrecip = document.createElement('p');
    weatherPrecip.className = 'partWeatherText';

    partWeatherDesc.appendChild(weatherCond)
    partWeatherDesc.appendChild(weatherTemp)
    partWeatherDesc.appendChild(weatherWind)
    partWeatherDesc.appendChild(weatherPrecip)

    partWeatherContainer.appendChild(partWeatherIcon)
    partWeatherContainer.appendChild(partWeatherDesc)
}

const appendDailyWeather = (nextWeather) => {
    const currentDay = document.createElement('div');
    currentDay.className = 'dailyWeather';
    const currentDayTitle = document.createElement('p');
    currentDayTitle.className = 'dailyWeatherTitle'
    currentDay.appendChild(currentDayTitle)

    const partWeatherContainer = document.createElement('div');
    partWeatherContainer.className = 'partWeatherContainer'
    currentDay.appendChild(partWeatherContainer)

    const morningWeather = document.createElement('div');
    morningWeather.className = 'partWeather';
    const morningTitle = document.createElement('p');
    morningTitle.className = 'partWeatherTitle'
    morningTitle.innerText = 'Morning'
    morningWeather.appendChild(morningTitle)
    appendPartWeather(morningWeather)

    const noonWeather = document.createElement('div');
    noonWeather.className = 'partWeather';
    const noonTitle = document.createElement('p');
    noonTitle.className = 'partWeatherTitle'
    noonTitle.innerText = 'Noon'
    noonWeather.appendChild(noonTitle)
    appendPartWeather(noonWeather)

    const eveningWeather = document.createElement('div');
    eveningWeather.className = 'partWeather';
    const eveningTitle = document.createElement('p');
    eveningTitle.className = 'partWeatherTitle'
    eveningTitle.innerText = 'Evening'
    eveningWeather.appendChild(eveningTitle)
    appendPartWeather(eveningWeather)

    const nightWeather = document.createElement('div');
    nightWeather.className = 'partWeather';
    const nightTitle = document.createElement('p');
    nightTitle.className = 'partWeatherTitle'
    nightTitle.innerText = 'Night'
    nightWeather.appendChild(nightTitle)
    appendPartWeather(nightWeather)

    partWeatherContainer.appendChild(morningWeather)
    partWeatherContainer.appendChild(noonWeather)
    partWeatherContainer.appendChild(eveningWeather)
    partWeatherContainer.appendChild(nightWeather)
    nextWeather.appendChild(currentDay)
};
content.appendChild(nextWeather)
appendDailyWeather(nextWeather)

class hourWeather {
    constructor(JSON) {
        this.icon = JSON.icon
        this.cond = JSON.conditions.split(',')[0]
        this.temp = [JSON.temp, JSON.feelslike]
        this.wind = JSON.windspeed
        this.precip = [JSON.precip, JSON.precipprob]
    }
}

const createNextWeather3Days = (weatherJSON) => {

}

const createNextWeather = (weatherJSON) => {
    const weatherDays = weatherJSON.days;
    const currentDay = weatherDays[0];
    const weatherHours = [5, 11, 17, 23];
    const partWeatherArr = []
    for (let hour of weatherHours) {
        const partWeather = new hourWeather(currentDay.hours[hour])
        partWeatherArr.push(partWeather)
    }
    const parentContainer = document.querySelector('.dailyWeather')
    const containerTitle = parentContainer.firstElementChild
    dateTransform(containerTitle, currentDay.datetime)
    const currentDayWeather = parentContainer.lastElementChild
    // console.log(currentDayWeather.closest('.dailyWeatherTitle'))
    for (let i = 0; i < 4; i++) {
        const el = currentDayWeather.children[i]
        const weather = partWeatherArr[i]
        loadIcon(el.children[1], weather.icon);
        let [
            weatherCond,
            weatherTemp,
            weatherWind,
            weatherPrecip
            ] = el.lastElementChild.children
        weatherCond.innerText = weather.cond
        temperatureCheck(weatherTemp, weather.temp)
        weatherWind.innerText = `${weather.wind} m/s`
        precipitationCheck(weatherPrecip, weather.precip)
    }
}

const createWeather = (weatherJSON) => {
    console.log(weatherJSON)
    const currentConditions = weatherJSON.currentConditions
    const currentTime = document.querySelector('#currentTime')
    const currentTemp = document.querySelector('#currentTemp')
    const currentWeatherIcon = document.querySelector('#currentWeatherIcon')
    const currentTempFeelsLike = document.querySelector('#currentTempFeelsLike')
    const currentWeatherDesc = document.querySelector('#currentWeatherDesc')
    const currentWind = document.querySelector('#currentWind')
    const currentWindGust = document.querySelector('#currentWindGust')
    const currentPrecipProb = document.querySelector('#currentPrecipProb')

    currentTime.innerText = `${currentConditions.datetime}`
    currentTemp.innerText = `${currentConditions.temp}°C | °F`
    loadIcon(currentWeatherIcon, currentConditions.icon)
    currentTempFeelsLike.innerText = `Feels like ${currentConditions.feelslike}°C`
    conditionsCheck(currentWeatherDesc, currentConditions.conditions)
    currentWind.innerText = `${currentConditions.windspeed} m/s`
    gustsCheck(currentWindGust, currentConditions.windgust)
    precipitationCheck(currentPrecipProb, [currentConditions.precip, currentConditions.precipprob])
    createNextWeather(weatherJSON)
}

submitButton.addEventListener('click', async (e) => {
    const cityName = searchInput.value.trim();
    if (!cityName) {
        console.log('Enter valid city name')
        return
    }

    try {
        const weatherJSON = await getDailyWeather(cityName)
        createWeather(weatherJSON)
    } catch (error) {
        throw new Error(`Something went wrong... ${error}`)
    }
})

const loadIcon = async (element, iconName) => {
  try {
    const mod = await import(/* webpackMode: "eager" */ `./icons/${iconName}.svg`);
    element.innerHTML = mod.default || mod;
  } catch (err) {
    console.error('Failed to load icon:', err);
  }
}



