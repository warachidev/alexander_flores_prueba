import React, { useContext } from 'react'
import { useGeocoding } from '../hooks/useGeocoding'
import { LocationContext } from '../context/location'

function ListLocations({ cities }) {
  const { location, setLocation } = useContext(LocationContext)

  function handleOnClick(city) {
    console.log(city)
    setLocation(prevState => ({
      ...prevState,
      loading: true,
      locationSelected: true,
      locationData: {
        id: city.id,
        name: city.name,
        latitude: city.latitude,
        longitude: city.longitude,
        country_code: city.country_code,
        state: city.admin1,
        country: city.country
      }
    }))


    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code&hourly=temperature_2m&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`)
      .then(res => res.json())
      .then(data => {
        console.log(data)
        setLocation(prevState => ({
          ...prevState,
          loading: false,
          weatherResult: data
        }))
      })
  }

  return (
    <ul>
      {
        cities.map(city => (
          <li key={city.id} onClick={() => { handleOnClick(city) }}>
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

export function Location() {
  const cities = useGeocoding()
  const hasResult = cities.mappedCities?.length > 0

  return (
    hasResult
      ? <ListLocations cities={cities.mappedCities} />
      : <NoLocation />
  )
}