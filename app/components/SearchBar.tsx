"use client"
import { useAirportStore } from "../store/useAirportStore"
import { useCallback } from "react"

const SearchBar = () => {
    const {inputValue, setInputValue, search} = useAirportStore()

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    }, [setInputValue])

    const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      search()
    }
    }, [search])


    return (
        <div className="w-full flex justify-center">
            <input
                type="text"
                value={inputValue}
                onChange={handleChange}
                onKeyDown={handleKeyPress}
                placeholder="Buscar aeropuertos..."
                className="w-full max-w-3xl px-4 py-3 rounded-full bg-white text-blue-primary text-base placeholder:text-blue-top focus:outline-none focus:ring-2 focus:ring-blue-top/50 shadow-lg"
            />
        </div>
    )
}

export default SearchBar

