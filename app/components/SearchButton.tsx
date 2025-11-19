"use client"

import { useCallback } from "react";
import SearchIcon from "../Icons/SearchIcon"
import { useAirportStore } from "../store/useAirportStore"

const SearchButton = () => {

  const { search } = useAirportStore()

   const handleSearch = useCallback(() => {
    search();
  }, [search]);

  return (
    <button 
    onClick={handleSearch} 
    className="px-6 py-2 rounded-lg border border-white bg-linear-to-r from-blue-primary to-blue-aquamarine text-white font-medium flex items-center gap-4 hover:opacity-90 transition-opacity cursor-pointer">
        <SearchIcon size={28}/>
        <span className="text-white font-medium font-inter text-base">Buscar</span>
    </button>
  )
}

export default SearchButton