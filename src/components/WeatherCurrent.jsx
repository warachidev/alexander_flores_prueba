import React from 'react';
import { getWeatherInfo } from '../services/getWeatherInfo';

function WeatherCurrent({ temperature, temperature_unit, wind_speed, wind_speed_unit, weather_code, weather_unit }) {
    const temperatureRounded = Math.round(temperature);
    const weatherInfo = getWeatherInfo(weather_code);
    
    return (
        <div className="bg-white shadow-lg rounded-3xl p-8 max-w-sm w-full">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Tarija, Bolivia</h1>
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
        </div>
    );
}

export default WeatherCurrent;