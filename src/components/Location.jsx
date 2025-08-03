import React, { useContext } from 'react'
import { useGeocoding } from '../hooks/useGeocoding'
import { LocationContext } from '../context/location'
import { searchWeather } from '../services/searchWeather'

function ListLocations({ cities }) {
  const { location, setLocation } = useContext(LocationContext)

  const handleOnClick = async (city) => {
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

    try {
      const data = await searchWeather({ latitude: city.latitude, longitude: city.longitude })
      console.log(data)
      setLocation(prevState => ({
        ...prevState,
        loading: false,
        weatherResult: data
      }))
    }
    catch (error) {
      console.log(error)
    }
  }

  return (
    <ul>
      {
        cities.map(city => (
          <li key={city.id} onClick={() => handleOnClick(city)}>
            <div class="flex items-center gap-4 bg-slate-50 px-4 min-h-[72px] py-2 justify-between">
              <div class="flex flex-col justify-center">
                <p class="text-[#0d141c] text-base font-medium leading-normal line-clamp-1">{city.name}</p>
                <p class="text-[#49709c] text-sm font-normal leading-normal line-clamp-2">{city.state}, {city.country}</p>
              </div>
              <img
                src={`https://flagsapi.com/${city.country_code}/flat/24.png`}
                alt={`Flag of ${city.country}`}
                style={{ borderRadius: '50%', width: '24px', height: '24px' }} />
            </div>
            {/*  <h3>{city.name}</h3>
            <p>{city.state}</p>
            <p>{city.country}</p>
            <img
              src={`https://flagsapi.com/${city.country_code}/flat/24.png`}
              alt={`Flag of ${city.country}`}
              style={{ borderRadius: '50%', width: '24px', height: '24px' }} /> */}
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