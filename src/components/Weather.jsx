import React from 'react'
import respons from '../mocks/responseWeather.json'
export default function Weather() {
    const weather = respons.current
    const weather_unit = respons.current_units
    return (
        <>
            <p>Nombre de la ciudad.</p>
            <p>Temperatura {weather.temperature_2m} {weather_unit.temperature_2m}</p>
            <p>○ Velocidad del viento {weather.wind_speed_10m} {weather_unit.wind_speed_10m}</p>
            <p>○ Un código o descripción del clima (ej. "Soleado", "Nublado").</p>
            <h2>Proximos 7 dias</h2>
            <p>○ Fecha.</p>
            <p> ○ Temperatura máxima y mínima.</p>
            <p>○ Un ícono o descripción representativa del clima para ese día.</p>

        </>
    )
}
