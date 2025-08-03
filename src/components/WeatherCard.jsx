import React from 'react';
import { getWeatherInfo } from '../services/getWeatherInfo';


function WeatherCard({ date, min, max, weather_code }) {
    const roundedMin = Math.round(min);
    const roundedMax = Math.round(max);

    const [year, month, day] = date.split('-');
    const simplifiedDate = `${day}/${month}`;

    const weatherInfo = getWeatherInfo(weather_code);

    return (
        <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-between shadow-sm">
            <div className="w-1/4 text-gray-700 font-medium">{simplifiedDate}</div>
            <div className="w-1/4 text-center text-gray-700">{roundedMin}° C</div>
            <div className="w-1/4 text-center text-gray-700">{roundedMax}° C</div>
            <div className="w-1/4 flex flex-col items-center">
                <span className={`material-symbols-outlined ${weatherInfo.class_color} text-3xl`}>{weatherInfo.icon}</span>
                <span className="text-xs text-gray-500">{weatherInfo.description}</span>
            </div>
        </div>
    );
}

export default WeatherCard;