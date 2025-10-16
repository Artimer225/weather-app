const conditionsCheck = (el, weatherCond) => {
  if (weatherCond.split(", ").length === 2) {
    let [first, second] = weatherCond.split(", ");
    second = second.toLowerCase();
    el.innerText = `${first}, ${second}`;
  } else {
    el.innerText = weatherCond;
  }
};

// check if feelslike temp is similar to the real temp; if so, return only the temp
const temperatureCheck = (container, weatherTemp) => {
  const temp = Math.round(weatherTemp[0]);
  const feelslike = Math.round(weatherTemp[1]);
  let dif = temp - feelslike;
  const tempC = container.firstElementChild;
  const tempF = container.lastElementChild;
  if (dif > 1) {
    tempC.innerText = `${temp} (${feelslike})°`;
    tempF.innerText = `${tempConvert(temp)} (${tempConvert(feelslike)})°`;
  } else {
    tempC.innerText = `${temp}°`;
    tempF.innerText = `${tempConvert(temp)}°`;
  }
};

const gustsCheck = (el, weatherGusts) => {
  return weatherGusts
    ? (el.innerText = `${round(weatherGusts)} m/s`)
    : (el.innerText = "None");
};

const precipitationCheck = (el, weatherPrecip) => {
  let precip = weatherPrecip[0] ? weatherPrecip[0] : 0;
  precip = Math.round(precip * 10) / 10;
  const precipprob = weatherPrecip[1] ? weatherPrecip[1] : 0;
  el.innerText = `${precip} mm | ${precipprob}%`;
};

const dateConvert = (el, datetime) => {
  const dayName = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const date = new Date(`${datetime}`);
  const day = date.getDay();
  const month = date.getMonth();
  el.innerText = `${dayName[day]} ${date.getDate()} ${monthNames[month]}`;
};

const timeConvert = (el, time) => {
  const time12hr = new Date("1991-01-01T" + time + "Z").toLocaleString(
    "en-US",
    { timeZone: "UTC", hour12: true, hour: "numeric", minute: "numeric" },
  );
  el.innerText = time12hr;
};

const toggleTemp = (e, unit) => {
  const currentTempC = document.querySelector("#currentTempC");
  const currentTempF = document.querySelector("#currentTempF");
  const feelsLikeC = document.querySelector("#feelsLikeC");
  const feelsLikeF = document.querySelector("#feelsLikeF");

  const tempF = document.querySelector("#tempF");
  const tempC = document.querySelector("#tempC");

  if (unit === "C" && tempF.className === "active") {
    tempF.classList.remove("active");
    tempF.classList.add("inactive");
    tempC.classList.remove("inactive");
    tempC.classList.add("active");
    currentTempF.classList.add("hidden");
    currentTempC.classList.remove("hidden");
    feelsLikeC.classList.remove("hidden");
    feelsLikeF.classList.add("hidden");

    const tempCElements = document.querySelectorAll(".tempC");
    tempCElements.forEach((el) => {
      el.classList.remove("hidden");
    });

    const tempFElements = document.querySelectorAll(".tempF");
    tempFElements.forEach((el) => {
      el.classList.add("hidden");
    });
  }

  if (unit === "F" && tempC.className === "active") {
    tempC.classList.remove("active");
    tempC.classList.add("inactive");
    tempF.classList.remove("inactive");
    tempF.classList.add("active");
    currentTempC.classList.add("hidden");
    currentTempF.classList.remove("hidden");
    feelsLikeC.classList.add("hidden");
    feelsLikeF.classList.remove("hidden");

    const tempCElements = document.querySelectorAll(".tempC");
    tempCElements.forEach((el) => {
      el.classList.add("hidden");
    });

    const tempFElements = document.querySelectorAll(".tempF");
    tempFElements.forEach((el) => {
      el.classList.remove("hidden");
    });
  }
};

const round = (num) => {
  return Math.round(num);
};

const tempConvert = (temp) => {
  return Math.round((temp * 9) / 5 + 32);
};

class hourWeather {
  constructor(JSON) {
    this.icon = JSON.icon;
    this.cond = JSON.conditions.split(",")[0];
    this.temp = [JSON.temp, JSON.feelslike];
    this.wind = JSON.windspeed;
    this.precip = [JSON.precip, JSON.precipprob];
  }
}

export {
  conditionsCheck,
  temperatureCheck,
  gustsCheck,
  precipitationCheck,
  dateConvert,
  timeConvert,
  toggleTemp,
  round,
  tempConvert,
  hourWeather,
};
