"use client"

import { useState } from "react"
import { useAirportStore } from "@/app/store/useAirportStore";
import PaginationButton from "./PaginationButton";


const VISIBLE_PAGES_MOBILE = 3
const VISIBLE_PAGES_TABLET = 5
const VISIBLE_PAGES_DESKTOP = 8

const getVisiblePages = (): number => {
  if (typeof window === "undefined") return VISIBLE_PAGES_DESKTOP
  
  const width = window.innerWidth
  if (width < 640) return VISIBLE_PAGES_MOBILE
  if (width < 1024) return VISIBLE_PAGES_TABLET
  return VISIBLE_PAGES_DESKTOP
}

const getPaginationRange = (currentPage: number, totalPages: number, visiblePages: number) => {
  let start = Math.max(1, currentPage - Math.floor(visiblePages / 2))
  let end = start + visiblePages - 1

  if (end > totalPages) {
    end = totalPages
    start = Math.max(1, end - visiblePages + 1)
  }

  return { start, end }
}

const Pagination = () => {
  const { currentPage, totalPages, nextPage, previousPage, goToPage } = useAirportStore()
  const [visiblePages, setVisiblePages] = useState(getVisiblePages())

  if (typeof window !== "undefined") {
    window.addEventListener("resize", () => {
      setVisiblePages(getVisiblePages())
    })
  }

  if (totalPages <= 1) return null

  const { start, end } = getPaginationRange(currentPage, totalPages, visiblePages)
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i)

  return (
    <nav className="w-full flex items-center justify-center py-4 sm:py-6">
      <div className="flex items-center gap-1 sm:gap-2 md:gap-3 flex-wrap justify-center">
        {/* Botón anterior */}
        <PaginationButton
          onClick={previousPage}
          disabled={currentPage === 1}
          ariaLabel="Página anterior"
        >
          Anterior
        </PaginationButton>

        {/* Botón para ir a primera página */}
        {start > 1 && (
          <>
            <PaginationButton
              onClick={() => goToPage(1)}
              isActive={currentPage === 1}
            >
              1
            </PaginationButton>
            {start > 2 && <span className="text-white text-xs sm:text-sm">...</span>}
          </>
        )}

        {/* Páginas visibles */}
        <div className="flex items-center gap-1 sm:gap-2">
          {pages.map((page) => (
            <PaginationButton
              key={page}
              onClick={() => goToPage(page)}
              isActive={page === currentPage}
              ariaCurrentPage={page === currentPage}
            >
              {page}
            </PaginationButton>
          ))}
        </div>

        {/* Botón para ir a última página */}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span className="text-white text-xs sm:text-sm">...</span>}
            <PaginationButton
              onClick={() => goToPage(totalPages)}
              isActive={currentPage === totalPages}
            >
              {totalPages}
            </PaginationButton>
          </>
        )}

        {/* Botón siguiente */}
        <PaginationButton
          onClick={nextPage}
          disabled={currentPage === totalPages}
          ariaLabel="Página siguiente"
        >
          Siguiente
        </PaginationButton>
      </div>
    </nav>
  )
}

export default Pagination