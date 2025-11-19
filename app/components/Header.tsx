"use client"

import { useState } from "react"
import SearchBar from "./SearchBar"
import SearchButton from "./SearchButton"
import TextGradient from "./TextGradient"
import SearchIcon from "../Icons/SearchIcon"

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="w-full py-4 bg-transparent">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between gap-4">
        
          <div className="shrink-0">
           
            <div className="md:hidden text-left">
              <TextGradient text="SkyConnect" className="text-xl leading-tight block" />
              <TextGradient text="Explorer" className="text-xl leading-tight block -mt-1" />
            </div>

            {/* Desktop: título en una línea */}
            <div className="hidden md:block">
              <TextGradient text="SkyConnect Explorer" className="text-xl md:text-2xl" />
            </div>
          </div>

          {/* Desktop: search centrado */}
          <div className="hidden md:flex flex-1 justify-center px-6">
            <div className="w-full max-w-2xl">
              <SearchBar />
            </div>
          </div>

         
          <div className="hidden md:flex shrink-0">
            <SearchButton />
          </div>

     
          <div className="md:hidden">
            <button
              aria-expanded={mobileOpen}
              aria-controls="mobile-search-panel"
              aria-label={mobileOpen ? "Cerrar búsqueda" : "Abrir búsqueda"}
              onClick={() => setMobileOpen((s) => !s)}
              className="p-2 rounded-md bg-gray-800 text-gray-100 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-smooth"
            >
              <SearchIcon size={28}/>
            </button>
          </div>
        </div>


        <div
          id="mobile-search-panel"
          className={`md:hidden overflow-hidden transition-[max-height] duration-300 mt-3 ${mobileOpen ? "max-h-80" : "max-h-0"}`}
        >
          <div className="bg-gray-800/60 rounded-lg p-3 flex flex-col gap-3 interactive-hover fade-in-up">
            <SearchBar />
            <div className="flex justify-end">
              <SearchButton />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

