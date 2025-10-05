import { useEffect, useState, useCallback} from "react";
import { formatWeatherDataDaily } from "./utils/formatWeatherDataDaily";
import Today from './components/Today';
import WeekDay from './components/WeekDay';
function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error,setError] = useState(false);
  const [geoloc, setGeoloc] = useState({latitude:0, longitude: 0});
  const [weatherUnits,setWeatherUnits] = useState({});
  const [weatherData, setWeatherData] = useState([]);


    const getGeolocalisation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      setGeoloc({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
    },
    () =>{
      setError(true);
    }
  );
  };

  const fetchWeather = useCallback(async (url) => {
    setError(false);
    try {
      const res = await fetch(url);
      const data = await res.json();

      if(Object.keys(data).length === 0){
        setError(true);
      }else{
        //formatted daily unit
        const formattedDailyData = formatWeatherDataDaily(data.daily);
        setWeatherData(formattedDailyData)
        //unités
        setWeatherUnits({
          rain: data.daily_units.precipitation_sum,
          temperature: data.daily_units.temperature_2m_max,
          wind: data.daily_units.wind_speed_10m_max,
        }) 
      }
    } catch (error) {
      
    }
  },[]); 

  useEffect(() => {
    setIsLoading(true);

    if(!navigator.geolocation){
      window.alert(
        "votre navigateur ne permet pas la geolocalisation pour utiliser cette application !"
      );
    }

   getGeolocalisation();
   fetchWeather(
    `https://api.open-meteo.com/v1/forecast?latitude=${geoloc.latitude}&longitude=${geoloc.longitude}&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,wind_speed_10m_max&timezone=GMT`
   ).then(() => setIsLoading(false));
  },[fetchWeather, geoloc.latitude, geoloc.longitude]);



  //si chargement
  if (isLoading){
    return (
      <div className="min-h-screen h-max bg-cyan-600 flex justify-center items-start p-8 md:px-20">
        <p className="text-center text-red-500">chargement</p>
      </div>
    );
  }
  if(error){
    return (
      <div className="min-h-screen h-max bg-cyan-600 justify-center items-start p-8 md:px-20">
        <p className="text-center text-red-600">
          Une erreur est survenue ...
        </p>
      </div>
    )
  }

  return <div className="min-h-screen h-max bg-cyan-600 flex justify-center items-startp-8 md:px-20">
    <div className="w-full max-w-7xl bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg shadow-lg p4 md:px-12 md:py-8 xl:py-12 xl:px-28">
      <Today data = {weatherData[0]} weatherUnits = {weatherUnits}/>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 xl:grid-cols-6"> 
        {weatherData && 
          weatherData
          .slice(1, weatherData.length)
          .map((data, index) => (
          <WeekDay key={index} data = {data} weatherUnits = {weatherUnits}/>
        ))}
      </div>
    </div>
  </div>;
}
export default App;
