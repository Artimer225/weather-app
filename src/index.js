import './styles.css';

const content = document.querySelector('#content')
const searchInput = document.querySelector('#searchQuery')
const submitButton = document.querySelector('#submitQuery');
const apiKey = '9Y29YCLAH2WBFDLBHDA6AX9PM'


const currentWeather = document.createElement('div');
currentWeather.id = 'currentWeather';
content.appendChild(currentWeather)

const nextWeather = document.createElement('div');
nextWeather.id = 'nextWeather';
content.appendChild(nextWeather)

const loaderContainer = document.createElement('div');
loaderContainer.id = 'loaderContainer'
const loader = document.createElement('span')
loader.className = 'loader'
loaderContainer.appendChild(loader)
content.appendChild(loaderContainer)

// i've got to make it into proper initPage, instead of having several funcs
const appendCurrentWeather = () => {
    if (currentWeather.hasChildNodes()) {
        while (currentWeather.hasChildNodes()) {
            currentWeather.removeChild(currentWeather.lastChild)
        }
    }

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
    const currentTempActual = document.createElement('div');
    currentTempActual.id = 'currentTempActual'
    const currentTempC = document.createElement('p')
    const currentTempF = document.createElement('p')
    const currentTempFeelsLikeContainer = document.createElement('div');
    currentTempFeelsLikeContainer.id = 'currentTempFeelsLikeContainer';
    const feelsLikeC = document.createElement('span')
    feelsLikeC.id = 'feelsLikeC'
    const feelsLikeF = document.createElement('span')
    feelsLikeF.id = 'feelsLikeF'
    feelsLikeF.classList.add('hidden')
    const feelsLikeText = document.createElement('p')
    feelsLikeText.innerText = 'Feels like '
    feelsLikeText.appendChild(feelsLikeC)
    feelsLikeText.appendChild(feelsLikeF)
    currentTempFeelsLikeContainer.appendChild(feelsLikeText)
    const currentWeatherDesc = document.createElement('p')

    const tempContainer = document.createElement('div');
    tempContainer.id = 'tempContainer'
    tempContainer.appendChild(currentTempC)
    tempContainer.appendChild(currentTempF)

    const tempSignsContainer = document.createElement('div');
    tempSignsContainer.id = 'tempSignsContainer'

    const tempC = document.createElement('span');
    tempC.id = 'tempC';
    tempC.className = 'active'
    tempC.innerText = '°C'
    const tempF = document.createElement('span');
    tempF.id = 'tempF';
    tempF.className = 'inactive'
    tempF.innerText = '°F'

    tempSignsContainer.appendChild(tempC)
    tempSignsContainer.appendChild(tempF)

    currentTempActual.appendChild(tempContainer)
    currentTempActual.appendChild(tempSignsContainer)

    currentMainData.appendChild(currentTempActual);
    currentMainData.appendChild(currentTempFeelsLikeContainer);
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
    currentTempC.id = 'currentTempC'
    currentTempF.id = 'currentTempF'
    currentTempF.classList.add('hidden')
    currentWeatherDesc.id = 'currentWeatherDesc'
    currentWind.id = 'currentWind'
    currentPrecipProb.id = 'currentPrecipProb'

    currentWeather.appendChild(currentTitleContainer)
    currentWeather.appendChild(currentTempContainer)

}

async function getDailyWeather(city) {
    const url =  `https://weather.visualcrossing.com/VisualCrossingWebServices` +
        `/rest/services/timeline/${city}?unitGroup=metric&key=${apiKey}&contentType=json`
    try {
        const weather = await fetch(url)
        currentWeather.style.display = 'grid'
        nextWeather.style.display = 'flex'
        loaderContainer.style.display = 'none'
        return await weather.json();
    } catch (error) {
        throw new Error(`Response status: ${error.status}`)
    }
}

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
const temperatureCheck = (container, weatherTemp) => {
    const temp = Math.round(weatherTemp[0]);
    const feelslike = Math.round(weatherTemp[1]);
    let dif = temp - feelslike
    const tempC = container.firstElementChild;
    const tempF = container.lastElementChild;
    if (dif > 1) {
        tempC.innerText = `${temp} (${feelslike})°`
        tempF.innerText = `${tempConvert(temp)} (${tempConvert(feelslike)})°`
    } else {
        tempC.innerText = `${temp}°`
        tempF.innerText = `${tempConvert(temp)}°`
    }
}

const gustsCheck = (el, weatherGusts) => {
    return weatherGusts ? el.innerText = `${round(weatherGusts)} m/s` : el.innerText = 'None'
}

const precipitationCheck = (el, weatherPrecip) => {
    let precip = weatherPrecip[0] ? weatherPrecip[0] : 0;
    precip = Math.round(precip * 10) / 10
    const precipprob = weatherPrecip[1] ? weatherPrecip[1] : 0;
    el.innerText = `${precip} mm | ${precipprob}%`
}

const dateConvert = (el, datetime) => {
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

const timeConvert = (el, time) => {
    const time12hr = new Date('1991-01-01T' + time + 'Z')
        .toLocaleString('en-US',
            {timeZone:'UTC',hour12:true,hour:'numeric',minute:'numeric'}
        );
    el.innerText = time12hr
}

const toggleTemp = (e, unit) => {
    const currentTempC = document.querySelector('#currentTempC')
    const currentTempF = document.querySelector('#currentTempF')
    const feelsLikeC = document.querySelector('#feelsLikeC')
    const feelsLikeF = document.querySelector('#feelsLikeF')

    const tempF = document.querySelector('#tempF')
    const tempC = document.querySelector('#tempC')

    if (unit === 'C' && tempF.className ==='active') {
        tempF.classList.remove('active');
        tempF.classList.add('inactive')
        tempC.classList.remove('inactive')
        tempC.classList.add('active')
        currentTempF.classList.add('hidden');
        currentTempC.classList.remove('hidden');
        feelsLikeC.classList.remove('hidden')
        feelsLikeF.classList.add('hidden');

        const tempCElements = document.querySelectorAll('.tempC')
        tempCElements.forEach((el) => {el.classList.remove('hidden')})

        const tempFElements = document.querySelectorAll('.tempF');
        tempFElements.forEach((el) => {el.classList.add('hidden')})
    }

    if (unit === 'F' && tempC.className ==='active') {
        tempC.classList.remove('active');
        tempC.classList.add('inactive')
        tempF.classList.remove('inactive')
        tempF.classList.add('active')
        currentTempC.classList.add('hidden');
        currentTempF.classList.remove('hidden');
        feelsLikeC.classList.add('hidden')
        feelsLikeF.classList.remove('hidden');

        const tempCElements = document.querySelectorAll('.tempC')
        tempCElements.forEach((el) => {el.classList.add('hidden')})

        const tempFElements = document.querySelectorAll('.tempF');
        tempFElements.forEach((el) => {el.classList.remove('hidden')})
    }
}

const round = (num) => {
    return Math.round(num)
}

const tempConvert = (temp) => {
    return Math.round((temp * 9 / 5) + 32);
}

const appendPartWeather = (partWeatherContainer) => {
    const partWeatherIcon = document.createElement('div');
    partWeatherIcon.className = 'partWeatherIcon';

    const partWeatherDesc = document.createElement('div')
    partWeatherDesc.className = 'partWeatherDesc';

    const weatherCond = document.createElement('p');
    weatherCond.className = 'partWeatherText';

    const weatherTempContainer = document.createElement('div');
    const weatherTempC = document.createElement('p');
    weatherTempC.classList.add('partWeatherText', 'tempC');
    const weatherTempF = document.createElement('p');
    weatherTempF.classList.add('partWeatherText', 'tempF', 'hidden');
    weatherTempContainer.appendChild(weatherTempC)
    weatherTempContainer.appendChild(weatherTempF)

    const weatherWind = document.createElement('p');
    weatherWind.className = 'partWeatherText';

    const weatherPrecip = document.createElement('p');
    weatherPrecip.className = 'partWeatherText';

    partWeatherDesc.appendChild(weatherCond)
    partWeatherDesc.appendChild(weatherTempContainer)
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
    if (nextWeather.hasChildNodes()) {
        while (nextWeather.hasChildNodes()) {
            nextWeather.removeChild(nextWeather.lastChild)
        }
    }
    const weatherDays = weatherJSON.days;
    for (let i = 0; i < 3; i++) {
        appendDailyWeather(nextWeather)
        createNextWeather(weatherDays[i])
    }
}
const createNextWeather = (weatherDayJSON) => {
    const currentDay = weatherDayJSON
    const weatherHours = [5, 11, 17, 23];
    const partWeatherArr = []
    for (let hour of weatherHours) {
        const partWeather = new hourWeather(currentDay.hours[hour])
        partWeatherArr.push(partWeather)
    }
    // const parentContainer = document.querySelector('.dailyWeather')
    const parentContainer = nextWeather.lastElementChild
    const containerTitle = parentContainer.firstElementChild
    dateConvert(containerTitle, currentDay.datetime)
    const currentDayWeather = parentContainer.lastElementChild
    for (let i = 0; i < 4; i++) {
        const el = currentDayWeather.children[i]
        const weather = partWeatherArr[i]
        loadIcon(el.children[1], weather.icon);
        let [
            weatherCond,
            weatherTempContainer,
            weatherWind,
            weatherPrecip
            ] = el.lastElementChild.children
        weatherCond.innerText = weather.cond
        temperatureCheck(weatherTempContainer, weather.temp)
        weatherWind.innerText = `${round(weather.wind)} m/s`
        precipitationCheck(weatherPrecip, weather.precip)
    }
}
const loadIcon = async (element, iconName) => {
  try {
    const mod = await import(`./icons/${iconName}.svg`);
    element.innerHTML = mod.default || mod;
  } catch (err) {
    console.error('Failed to load icon:', err);
  }
}
const createWeather = (weatherJSON) => {
    appendCurrentWeather()
    console.log(weatherJSON)
    const currentConditions = weatherJSON.currentConditions
    const currentTime = document.querySelector('#currentTime')
    const currentTempC = document.querySelector('#currentTempC')
    const currentTempF = document.querySelector('#currentTempF')
    const currentWeatherIcon = document.querySelector('#currentWeatherIcon')
    const feelsLikeC = document.querySelector('#feelsLikeC')
    const feelsLikeF = document.querySelector('#feelsLikeF');
    const currentWeatherDesc = document.querySelector('#currentWeatherDesc')
    const currentWind = document.querySelector('#currentWind')
    const currentWindGust = document.querySelector('#currentWindGust')
    const currentPrecipProb = document.querySelector('#currentPrecipProb')

    timeConvert(currentTime, currentConditions.datetime)
    currentTempC.innerText = `${round(currentConditions.temp)}`
    currentTempF.innerText = tempConvert(currentConditions.temp)
    loadIcon(currentWeatherIcon, currentConditions.icon)
    feelsLikeC.innerText = `${round(currentConditions.feelslike)}°`
    feelsLikeF.innerText = `${tempConvert(currentConditions.feelslike)}°`
    conditionsCheck(currentWeatherDesc, currentConditions.conditions)
    currentWind.innerText = `${round(currentConditions.windspeed)} m/s`
    gustsCheck(currentWindGust, currentConditions.windgust)
    precipitationCheck(currentPrecipProb, [currentConditions.precip, currentConditions.precipprob])

    createNextWeather3Days(weatherJSON)
}

submitButton.addEventListener('click', async (e) => {
    e.preventDefault()
    loaderContainer.style.display = 'flex'
    currentWeather.style.display = 'none'
    nextWeather.style.display = 'none'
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

content.addEventListener('click', e => {
    if (e.target.closest('#tempC')) {
        toggleTemp(e, 'C')
    }
    if (e.target.closest('#tempF')) {
        toggleTemp(e, 'F')
    }
})
