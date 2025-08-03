import { createContext,useState } from "react";

export const LocationContext = createContext()

export function LocationProvider({ children }) {
    const [location, setLocation] = useState({
        loading: false,
        locationSelected: false,
        geocodingResults: {},
        locationData: {},
        weatherResult: []
    })

    return (
        <LocationContext.Provider value={{
            location,
            setLocation
        }}>
            {children}
        </LocationContext.Provider>
    )
}