import './App.css'
import React, { useContext, useRef } from 'react'
import { Location } from './components/Location'
import Weather from './components/Weather'
import { LocationContext } from './context/location'
import { searchLocation } from './services/searchLocation'
function App() {
  const { location, setLocation } = useContext(LocationContext)

  const inputRef = useRef()

  const handleSubmit = async (event) => {
    event.preventDefault()
    const inputEl = inputRef.current
    const value = inputEl.value
    /* console.log(value)
    console.log(location.loading, location.locationSelected) */
    setLocation(prevState => ({
      ...prevState,
      loading: true,
      locationSelected: false,
    }))

    try {
      const locationList = await searchLocation({ search: value })
      console.log(locationList)
      setLocation(prevState => ({
        ...prevState,
        loading: false,
        geocodingResults: locationList
      }))
    }
    catch (error) {
      console.log(error)
    }
    /* fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=20&language=es&format=json`)
      .then(res => res.json())
      .then(data => {
        console.log(data)
        console.log(event.target.value)
        setLocation(prevState => ({
          ...prevState,
          loading: false,
          locationSelected: false,
          geocodingResults: data.results
        }))
      }) */
  }




  return (
    <>
      <form className='sticky top-0 z-10 my-8 flex items-center' onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Buscar ciudad..."
          className="flex-grow p-3 border border-gray-300 rounded-l-full focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button type="submit" className="bg-blue-500 text-white p-3 rounded-r-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-search">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </form>

      <main>
        {location.loading
          ? (<p>Cargando...</p>)
          : (
            location.locationSelected
              ? (<Weather />)
              : (location.geocodingResults?.length > 0
                ? (<Location />)
                : (<p>No hay resultados</p>)
              )
          )
        }
      </main>

    </>
  )
}

export default App
