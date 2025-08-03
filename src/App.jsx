import './App.css'
import React, { useRef, useState } from 'react'
import { Location } from './components/Location'
import { useGeocoding } from './hooks/useGeocoding'
import Weather from './components/Weather'
function App() {
  const { cities: mappedCities } = useGeocoding()

  const inputRef = useRef()

  const handleSubmit = (event) => {
    event.preventDefault()
    const inputEl = inputRef.current
    const value = inputEl.value
    console.log(value)
  }
  const [locationSelected, setLocationSelected] = useState(false)
  return (
    <>
      <form className='form' onSubmit={handleSubmit}>
        <input ref={inputRef} type="text" placeholder="Buscar" style={{ flexGrow: 1, marginRight: '10px', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }} />
        <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-search">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </form>


      <main>
        {locationSelected
          ? (<Weather />)
          : (<Location cities={mappedCities} />)
        }

      </main>
    </>
  )
}

export default App
