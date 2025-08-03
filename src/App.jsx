import './App.css'
import React, { useContext } from 'react'
import { Location } from './components/Location'
import Weather from './components/Weather'
import { LocationContext } from './context/location'
import Header from './components/Header'
function App() {
  const { location } = useContext(LocationContext)

  return (
    <>
      <Header />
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
