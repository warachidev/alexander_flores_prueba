import responseGeocoding from '../mocks/responseGeocoding.json'

export function useGeocoding() {
    const cities = responseGeocoding.results

    const mappedCities = cities?.map(city => ({
        id: city.id,
        name: city.name,
        latitude: city.latitude,
        longitude: city.longitude,
        country_code: city.country_code,
        state: city.admin1,
        country: city.country
    }))
    return { cities: mappedCities }
}