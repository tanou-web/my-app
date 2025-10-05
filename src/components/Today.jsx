import React, { useState, useEffect } from "react";
import getEmojis from "../utils/getEmojis";
import emojis from "../utils/emojis";
import { formatDateToHoursMinutes } from "../utils/formatDateToHoursMinutes";

const Today = ({ data, weatherUnits }) => {
  const [weatherEmojis, setWeatherEmojis] = useState("");

  useEffect(() => {
    if (!data) return;

    const avTemp = Number(
      ((data.temperature_2m_max + data.temperature_2m_min) / 2).toFixed(1)
    );

    const weather = getEmojis({
      temperature: avTemp,
      precipitation: data.precipitation_sum,
      windspeed: data.wind_speed_10m_max,
    });
    setWeatherEmojis(weather);
  }, [data]);

  if (!data) return <div>Erreur...</div>;

  return (
    <div className="w-full max-w-4xl mx-auto mt-6">
      {/* Carte principale pour aujourd'hui */}
      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 p-6">
        {/* En-tête avec emoji et titre */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-6">
          <div className="text-7xl mb-4 md:mb-0">{weatherEmojis}</div>
          <div className="text-2xl font-bold text-gray-800 text-center md:text-right">
            Aujourd'hui, {data.day}
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-200 mb-6"></div>

        {/* Grille des informations météo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center text-gray-700">
              <span className="text-xl mr-3">{emojis.calendar}</span>
              <span>Jour : <strong>{data.day}</strong></span>
            </div>
            
            <div className="flex items-center text-gray-700">
              <span className="text-xl mr-3">{emojis.rain}</span>
              <span>Pluie : <strong>{data.precipitation_sum} {weatherUnits.rain}</strong></span>
            </div>
            
            <div className="flex items-center text-gray-700">
              <span className="text-xl mr-3">{emojis.sunrise}</span>
              <span>Levé du Soleil : <strong>{formatDateToHoursMinutes(new Date(data.sunrise))}</strong></span>
            </div>
            
            <div className="flex items-center text-gray-700">
              <span className="text-xl mr-3">{emojis.sunset}</span>
              <span>Couché du Soleil : <strong>{formatDateToHoursMinutes(new Date(data.sunset))}</strong></span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center text-gray-700">
              <span className="text-xl mr-3">{emojis.hot}</span>
              <span>Température Max : <strong>{data.temperature_2m_max} {weatherUnits.temperature}</strong></span>
            </div>
            
            <div className="flex items-center text-gray-700">
              <span className="text-xl mr-3">{emojis.cold}</span>
              <span>Température Min : <strong>{data.temperature_2m_min} {weatherUnits.temperature}</strong></span>
            </div>
            
            <div className="flex items-center text-gray-700">
              <span className="text-xl mr-3">{emojis.wind}</span>
              <span>Vent : <strong>{data.wind_speed_10m_max} {weatherUnits.windspeed}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Today;