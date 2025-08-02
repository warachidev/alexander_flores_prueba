import React from 'react'

function ListLocations({ cities }) {
  return (
    <ul>
      {
        cities.map(city => (
          <li key={city.id} onClick={
                     () => window.open(`/weather?lat=${city.coord.lat}&lon=${city.coord.lon}`, '_blank')
            
             }>
            <h3>{city.name}</h3>
            <p>{city.state}</p>
            <p>{city.country}</p>
            <img src={`https://flagsapi.com/${city.country_code}/flat/24.png`} alt={`Flag of ${city.country}`} style={{ borderRadius: '50%', width: '24px', height: '24px' }} />

          </li>
        ))
      }
    </ul>
  )
}

function NoLocation() {
  return <p>No hay resultados</p>
}

export function Location({ cities }) {
  const hasResult = cities?.length > 0

  return (
    hasResult
      ? <ListLocations cities={cities} />
      : <NoLocation />
  )
}