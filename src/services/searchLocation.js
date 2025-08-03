export const searchLocation = async ({ search }) => {
    if (search === '') return null
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search}&count=20&language=es&format=json`)
        const json = await response.json()
        const locationList = json.results
        return locationList
    }
    catch (error) {
        throw new Error('Error searching locations', { error })
    }
}