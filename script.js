//import { createIcons } from 'lucide';

async function fetchWeather(location = "London,UK", unitGroup = "metric") {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unitGroup}&include=hours&elements=datetime,tempmax,tempmin,temp,humidity,precip,windspeed,icon`,
  );
  console.log(response);
  const responseData = await response.json();
  console.log(responseData);
  return responseData;
}

const weather = fetchWeather();
