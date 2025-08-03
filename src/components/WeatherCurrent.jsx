import React, { useContext } from 'react';
import { getWeatherInfo } from '../services/getWeatherInfo';
import { LocationContext } from '../context/location';

function WeatherCurrent({ temperature, temperature_unit, wind_speed, wind_speed_unit, weather_code, weather_hourly }) {
    const { location } = useContext(LocationContext)
    const temperatureRounded = Math.round(temperature);
    const weatherInfo = getWeatherInfo(weather_code);

    return (
        <div className="bg-white shadow-lg rounded-3xl p-8 max-w-sm w-full mb-4">
            <div className="flex justify-between items-center mb-8">
                <div className='flex items-center'>
                    <p className="text-2xl font-bold text-gray-800">{location.locationData.name}, {location.locationData.state} {location.locationData.country} </p>
                    <img src={`https://flagsapi.com/${location.locationData.country_code}/flat/24.png`} alt={`Flag of ${location.locationData.country}`} style={{ borderRadius: '50%', width: '24px', height: '24px' }} />
                </div>
            </div>
            <div className="text-center mb-10">
                <p className="text-8xl font-thin text-gray-800 tracking-tight">{temperatureRounded}{temperature_unit}</p>
            </div>
            <div className="flex justify-around">
                <div className="text-center">
                    <span className={`material-symbols-outlined text-5xl ${weatherInfo.class_color} mb-2`}>{weatherInfo.icon}</span>

                    <p className="text-gray-600">{weatherInfo.description}</p>
                </div>
                <div className="text-center">
                    <span className="material-symbols-outlined text-5xl text-blue-400 mb-2">air</span>
                    <p className="text-xl font-bold text-gray-800">{wind_speed} <span className="text-sm font-normal">{wind_speed_unit}</span></p>
                    <p className="text-gray-600">Velocidad de viento</p>
                </div>
            </div>

            <div className="flex flex-col justify-center">
                <p className='text-lg my-3 font-bold text-gray-800'>Resumen del día</p>
                <div className="space-y-3" id="weather-list">
                    {weather_hourly.slice(0, 24).map((item, index) => (
                        <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-between shadow-sm">
                            <div className="w-1/4 text-center text-gray-700">{[index]}:00</div>
                            <div className="w-3/4 text-center text-gray-700">{weather_hourly[index]}° C</div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}

export default WeatherCurrent;