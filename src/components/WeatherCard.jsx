import React from 'react';

// Función auxiliar para determinar el color del ícono según su nombre.
const getIconColor = (icon) => {
  switch(icon) {
    case 'wb_sunny': return 'text-yellow-500';
    case 'wb_cloudy': return 'text-gray-500';
    case 'water_drop': return 'text-blue-500';
    default: return 'text-gray-700';
  }
}

function WeatherCard({ date, min, max, condition, icon }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between shadow-sm">
      <div className="w-1/4 text-gray-700 font-medium">{date}</div>
      <div className="w-1/4 text-center text-gray-700">{min}</div>
      <div className="w-1/4 text-center text-gray-700">{max}</div>
      <div className="w-1/4 flex flex-col items-center">
        <span className={`material-icons ${getIconColor(icon)} text-3xl`}>{icon}</span>
        <span className="text-xs text-gray-500">{condition}</span>
      </div>
    </div>
  );
}

export default WeatherCard;