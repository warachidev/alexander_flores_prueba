import React, { useContext } from 'react'
import WeatherCard from './WeatherCard';

import respons from '../mocks/responseWeather.json'
import WeatherCurrent from './WeatherCurrent';
import { LocationContext } from '../context/location';

export default function Weather() {
    const { location, setLocation } = useContext(LocationContext)
    const weather = location.weatherResult.current
    const weather_unit = location.weatherResult.current_units
    const next_days = location.weatherResult.daily


    const weatherData = [
        { date: '03/08', min: '4° C', max: '32° C', condition: 'Despejado', icon: 'wb_sunny' },
        { date: '04/08', min: '2° C', max: '28° C', condition: 'Despejado', icon: 'wb_sunny' },
        { date: '05/08', min: '2° C', max: '28° C', condition: 'Poco nublado', icon: 'wb_cloudy' },
        { date: '06/08', min: '2° C', max: '28° C', condition: 'Lluvia', icon: 'water_drop' },
        { date: '07/08', min: '2° C', max: '28° C', condition: 'Despejado', icon: 'wb_sunny' },
        { date: '08/08', min: '2° C', max: '28° C', condition: 'Despejado', icon: 'wb_sunny' },
        { date: '09/08', min: '2° C', max: '28° C', condition: 'Despejado', icon: 'wb_sunny' }
    ];

    return (
        <>

            <WeatherCurrent
                temperature={weather.temperature_2m}
                temperature_unit={weather_unit.temperature_2m}
                wind_speed={weather.wind_speed_10m}
                wind_speed_unit={weather_unit.wind_speed_10m}
                weather_code={weather.weather_code}
                weather_unit={weather_unit.weather_code}
            />


            <div className="w-full max-w-sm mx-auto bg-white rounded-3xl shadow-lg p-6 border border-gray-200">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Próximos 7 días</h1>
                <div className="grid grid-cols-4 text-sm font-medium text-gray-500 mb-4 px-4">
                    <span>Fecha</span>
                    <span className="text-center">Mínima</span>
                    <span className="text-center">Máxima</span>
                    <span></span>
                </div>
                <div className="space-y-3" id="weather-list">
                    {next_days.time.map((item, index) => (
                        <WeatherCard
                            key={index}
                            date={item}
                            min={next_days.temperature_2m_min[index]}
                            max={next_days.temperature_2m_max[index]}
                            weather_code={next_days.weather_code[index]}
                        /* icon={item.icon} */
                        />
                    ))}
                </div>
            </div>
        </>
    )
}
