import { useContext, useRef } from "react"
import { searchLocation } from "../services/searchLocation"
import { LocationContext } from "../context/location"

export default function Header() {
    const { setLocation } = useContext(LocationContext)
    const inputRef = useRef()

    const handleSubmit = async (event) => {
        event.preventDefault()
        const inputEl = inputRef.current
        const value = inputEl.value
        setLocation(prevState => ({
            ...prevState,
            loading: true,
            locationSelected: false,
        }))

        try {
            const locationList = await searchLocation({ search: value })
            setLocation(prevState => ({
                ...prevState,
                loading: false,
                geocodingResults: locationList
            }))
        }
        catch (error) {
            throw new Error('Error searching locations', { error })
        }
    }
    return (
        <header>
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
        </header>
    )
};
