
export const searchWeather = async ({ latitude, longitude }) => {
    if (latitude === '' && longitude === '') return null
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code&hourly=temperature_2m&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`)
        const weather = await response.json()
        return weather
    }
    catch (error) {
        throw new Error('Error searching weather', { error })
    }

}