export function getWeatherInfo(weather_code) {
    // Lista de códigos de clima, descripciones e iconos.
    const weatherCodes = [
        { code: 0, description: 'Cielo despejado', icon: 'wb_sunny', class_color: 'text-yellow-500' },
        { code: 1, description: 'Principalmente despejado', icon: 'partly_cloudy_day', class_color: 'text-yellow-400' },
        { code: 2, description: 'Parcialmente nublado', icon: 'partly_cloudy_day', class_color: 'text-yellow-400' },
        { code: 3, description: 'Mayormente nublado', icon: 'cloud', class_color: 'text-gray-600' },
        { code: 45, description: 'Niebla', icon: 'foggy', class_color: 'text-gray-500' },
        { code: 48, description: 'Niebla helada', icon: 'foggy', class_color: 'text-gray-500' },
        { code: 51, description: 'Llovizna ligera', icon: 'grain', class_color: 'text-blue-400' },
        { code: 53, description: 'Llovizna moderada', icon: 'grain', class_color: 'text-blue-400' },
        { code: 55, description: 'Llovizna densa', icon: 'grain', class_color: 'text-blue-400' },
        { code: 56, description: 'Llovizna helada ligera', icon: 'grain', class_color: 'text-blue-400' },
        { code: 57, description: 'Llovizna helada densa', icon: 'grain', class_color: 'text-blue-400' },
        { code: 61, description: 'Lluvia ligera', icon: 'rainy', class_color: 'text-blue-500' },
        { code: 63, description: 'Lluvia moderada', icon: 'rainy', class_color: 'text-blue-500' },
        { code: 65, description: 'Lluvia fuerte', icon: 'rainy', class_color: 'text-blue-500' },
        { code: 66, description: 'Lluvia helada ligera', icon: 'rainy', class_color: 'text-blue-500' },
        { code: 67, description: 'Lluvia helada fuerte', icon: 'rainy', class_color: 'text-blue-500' },
        { code: 71, description: 'Nieve ligera', icon: 'ac_unit', class_color: 'text-blue-400' },
        { code: 73, description: 'Nieve moderada', icon: 'ac_unit', class_color: 'text-blue-400' },
        { code: 75, description: 'Nieve fuerte', icon: 'ac_unit', class_color: 'text-blue-400' },
        { code: 77, description: 'Gránulos de nieve', icon: 'ac_unit', class_color: 'text-blue-400' },
        { code: 80, description: 'Chubascos de lluvia ligeros', icon: 'water_drop', class_color: 'text-blue-600' },
        { code: 81, description: 'Chubascos de lluvia moderados', icon: 'water_drop', class_color: 'text-blue-600' },
        { code: 82, description: 'Chubascos de lluvia violentos', icon: 'water_drop', class_color: 'text-blue-600' },
        { code: 85, description: 'Chubascos de nieve ligeros', icon: 'water_drop', class_color: 'text-blue-600' },
        { code: 86, description: 'Chubascos de nieve fuertes', icon: 'water_drop', class_color: 'text-blue-600' },
        { code: 95, description: 'Tormenta eléctrica', icon: 'thunderstorm', class_color: 'text-purple-600' },
        { code: 96, description: 'Tormenta eléctrica con granizo ligero', icon: 'thunderstorm', class_color: 'text-purple-600' },
        { code: 99, description: 'Tormenta eléctrica con granizo fuerte', icon: 'thunderstorm', class_color: 'text-purple-600' },
    ];


    const weather = weatherCodes.find(item => item.code === weather_code);

    if (weather) {
        return {
            description: weather.description,
            icon: weather.icon,
            class_color: weather.class_color,
        };
    } else {
        return null;
    }
}