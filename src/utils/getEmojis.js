import emojis from "./emojis";

const getEmojis = ({ temperature, precipitation, windspeed }) => {
  let weather = "";

  // Température
  if (temperature <= 0) weather += emojis.cold;
  else if (temperature >= 25) weather += emojis.hot;

  // Précipitations
  if (precipitation > 3) weather += emojis.rain;
  else if (precipitation > 1 && precipitation <= 3) weather += emojis.lightRain;
  else if (precipitation <= 1) weather += emojis.sun;

  // Vent
  if (windspeed > 25) weather += emojis.wind;

  return weather;
};

export default getEmojis;
