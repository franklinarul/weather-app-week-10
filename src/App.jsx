import { useState } from 'react';
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';
import HourlyForecast from './components/HourlyForecast';
import axios from 'axios';
import VideoComponents from './components/VideoComponents';
function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  const api_key = "993d8561d889437493e144130252108";
  const api_url = "https://api.weatherapi.com/v1/forecast.json";

  const fetchData = async (query) => {
    try {
      const response = await axios.get(
        `${api_url}?key=${api_key}&q=${query}&days=1&aqi=no&alerts=no`
      );
      setWeatherData(response.data);
      setError('');
    } catch (err) {
      console.error(err.response ? err.response.data : err.message);
      setError("Unable to fetch weather. Please check city name on API key.");
      setWeatherData(null);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchData(`${latitude},${longitude}`);
        },
        (err) => setError(err.message)
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter" && city.trim()) {
      fetchData(city);
    }
  };

  return (
    <div className="relative min-h-screen flex justify-center items-center">
       <VideoComponents/> 
      <div className="bg-white absolute shadow-lg p-4 sm:p-6 md:p-8 rounded-2xl max-w-md sm:max-w-lg md:max-w-xl">
        {/* Search Box */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
          <div className="flex border rounded-lg items-center px-2 py-2 w-full">
            <FaSearch className="h-5 w-5 text-gray-500"/>
            <input
              type="text"
              placeholder="Enter City Name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyUp={handleKeyPress}
              className="pl-2 border-none focus:outline-none w-full text-gray-700 text-sm sm:text-base"
            />
          </div>
          <button
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex items-center justify-center"
            onClick={getCurrentLocation}
          >
            <FaMapMarkerAlt className="w-5 h-5" />
          </button>
        </div>

        {/* Search Button */}
        <button
          onClick={() => fetchData(city)}
          className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition text-sm sm:text-base 
          hover:cursor-pointer"
        >
          Search
        </button>

        {/* Error Message */}
        {error && <p className="text-red-500 text-center mt-4 text-sm sm:text-base">{error}</p>}

        {/* Weather Data */}
        {weatherData && (
          <div className="mt-6 text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">{weatherData.location.name}</h2>
            <img
              src={weatherData.current.condition.icon}
              className="mx-auto h-20 sm:h-28 md:h-32"
              alt="Weather icon"
            />
            <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900">{weatherData.current.temp_c}°C</p>
            <p className="text-sm sm:text-base md:text-lg capitalize text-gray-600">
              {weatherData.current.condition.text}
            </p>

            {/* Hourly Forecast */}
            <HourlyForecast hourlyData={weatherData.forecast.forecastday[0].hour} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
                                        