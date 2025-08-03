import WeatherCard from "./WeatherCard";

function WeatherNext({ next_days }) {
    return (
        <div className="w-full max-w-sm mx-auto bg-white rounded-3xl shadow-lg p-6 border border-gray-200">
            <p className="text-3xl font-bold text-center text-gray-800 mb-6">Próximos 7 días</p>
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
    )
}

export default WeatherNext;