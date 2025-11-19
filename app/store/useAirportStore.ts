import { create } from "zustand"
import { getAirports } from "@/services/airports"
import { Airport } from "@/types/AirportTypes"
import { 
  calculateTotalPages, 
  getPaginatedItems, 
  validatePage,
  ITEMS_PER_PAGE 
} from "@/app/utils/paginationUtils"

import { filterAirports } from "@/app/utils/filterUtils"

type AirportStore = {
  allAirports: Airport[]
  filteredAirports: Airport[]
  currentAirports: Airport[]
  currentPage: number
  totalAirports: number
  totalPages: number
  itemsPerPage: number
  loading: boolean
  error: string | null
  searchTerm: string;
  inputValue: string;

  //acciones
  fetchAllAirports: () => Promise<void>
  goToPage: (page: number) => void
  nextPage: () => void
  previousPage: () => void
  search: () => void
  setInputValue: (value: string) => void
  reset: () => void
}


export const useAirportStore = create<AirportStore>((set, get) => ({
  allAirports: [],
  filteredAirports: [],
  currentAirports: [],
  totalAirports: 0,
  itemsPerPage: ITEMS_PER_PAGE,
  currentPage: 1,
  totalPages: 1,
  loading: false,
  error: null,
  searchTerm: "",
  inputValue: "",

  fetchAllAirports: async () => {
    set({ loading: true, error: null })
    try {
      const data = await getAirports()
      const totalPages = calculateTotalPages(data.airports.length)
      const currentAirports = getPaginatedItems(data.airports, 1)
      set({
        allAirports: data.airports,
        filteredAirports: data.airports,
        currentAirports,
        currentPage: 1,
        totalPages,
        totalAirports: data.airports.length,
        loading: false,
      })
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "Error desconocido",
      })
    }
  },

  setInputValue: (value: string) => {
    set({ inputValue: value })
  },
   search: () => {
    const { allAirports, inputValue, itemsPerPage } = get()
    const filtered = filterAirports(allAirports, inputValue)
    const totalPages = calculateTotalPages(filtered.length)
    const currentAirports = getPaginatedItems(filtered, 1, itemsPerPage)

    set({
      searchTerm: inputValue,
      filteredAirports: filtered,
      currentAirports,
      currentPage: 1,
      totalPages,
      totalAirports: filtered.length,
    })
  },

  clearSearch: () => {
    const { allAirports, itemsPerPage } = get()
    const totalPages = calculateTotalPages(allAirports.length)
    const currentAirports = getPaginatedItems(allAirports, 1, itemsPerPage)

    set({
      searchTerm: "",
      inputValue: "",
      filteredAirports: allAirports,
      currentAirports,
      currentPage: 1,
      totalPages,
      totalAirports: allAirports.length,
    })
  },

  goToPage: (page: number) => {
    const { allAirports, itemsPerPage, totalPages } = get()
    const validPage = validatePage(page, totalPages)
    const currentAirports = getPaginatedItems(allAirports, validPage, itemsPerPage)
    set({ currentPage: validPage, currentAirports })
  },

  nextPage: () => {
    const { currentPage, totalPages} = get()
    if (currentPage < totalPages) {
      get().goToPage(currentPage + 1)
    }
  },

  previousPage:() => {
    const { currentPage} = get()
    if (currentPage > 1) {
      get().goToPage(currentPage - 1)
    }
  },

  reset: () => {
    set({
      allAirports: [],
      filteredAirports: [],
      currentAirports: [],
      currentPage: 1,
      totalPages: 1,
      totalAirports: 0,
      loading: false,
      error: null,
      searchTerm: "",
      inputValue: "",
    })
  }

}))