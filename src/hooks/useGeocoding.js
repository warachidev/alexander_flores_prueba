import { useContext } from 'react'
import responseGeocoding from '../mocks/responseGeocoding.json'
import { LocationContext } from '../context/location'

export function useGeocoding() {
    const { location, setLocation } = useContext(LocationContext)
    const cities = location.geocodingResults
    const mappedCities = cities?.map(city => ({
        id: city.id,
        name: city.name,
        latitude: city.latitude,
        longitude: city.longitude,
        country_code: city.country_code,
        state: city.admin1,
        country: city.country
    }))
    return { mappedCities }
}