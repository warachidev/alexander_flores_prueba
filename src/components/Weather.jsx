import React, { useContext } from 'react'

import WeatherCurrent from './WeatherCurrent';
import { LocationContext } from '../context/location';
import WeatherNext from './WeatherNext';

export default function Weather() {
    const { location } = useContext(LocationContext)
    const weather = location.weatherResult.current
    const weather_unit = location.weatherResult.current_units
    const weather_hourly = location.weatherResult.hourly.temperature_2m
    const next_days = location.weatherResult.daily

    return (
        <div className="flex flex-col lg:flex-row justify-center items-start gap-8">
            <WeatherCurrent
                temperature={weather.temperature_2m}
                temperature_unit={weather_unit.temperature_2m}
                wind_speed={weather.wind_speed_10m}
                wind_speed_unit={weather_unit.wind_speed_10m}
                weather_code={weather.weather_code}
                weather_hourly={weather_hourly}
            />
            <WeatherNext
                next_days={next_days}
            />
        </div>
    )
}
