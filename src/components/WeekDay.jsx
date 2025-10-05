import React, { useEffect, useState } from 'react'
import getEmojis from "../utils/getEmojis";

const WeekDay = ({ data, weatherUnits }) => {
  const [weatherEmojis, setWeatherEmojis] = useState("");
  const [averageTemperature, setAverageTemperature] = useState(0);

  useEffect(() => {
    if(!data) return;

    const avTemp = (
      Number((data.temperature_2m_max + data.temperature_2m_min)/2)
      .toFixed(1));

    const weatherEmojis = getEmojis({
      temperature: avTemp,
      precipitation: data.precipitation_sum,
      windspeed: data.wind_speed_10m_max
    });
    
    setAverageTemperature(avTemp);
    setWeatherEmojis(weatherEmojis);
  }, [data]);

  return(
    <div className='
      text-center 
      p-4 
      rounded-xl 
      bg-white/40 
      backdrop-blur-sm 
      shadow-lg 
      hover:shadow-xl 
      transition-all 
      duration-300 
      flex 
      flex-col 
      justify-between 
      items-center 
      min-h-[140px]
      w-full
      max-w-[120px]
      mx-auto
      border 
      border-white/50
      hover:bg-white/50
    '>
      <p className='text-md font-semibold text-gray-700 mb-2'> 
        {data.day}
      </p>
      
      <div className='text-3xl mb-2 transition-transform duration-300 hover:scale-110'>
        {weatherEmojis && <div>{weatherEmojis}</div>}
      </div>
      
      <p className='text-lg font-bold text-gray-800'>
        {averageTemperature}
        <span className='text-sm font-semibold text-gray-600 ml-0.5'>
          {weatherUnits.temperature}
        </span>
      </p>
    </div>
  )  
};

export default WeekDay;