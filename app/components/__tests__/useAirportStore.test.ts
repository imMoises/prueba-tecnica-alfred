import { act } from "react-dom/test-utils"
import { useAirportStore } from "@/app/store/useAirportStore"

jest.mock("@/services/airports", () => ({
  getAirports: jest.fn().mockResolvedValue({
    airports: [
      { iata: "BOG", name: "Bogotá" },
      { iata: "MDE", name: "Medellín" },
      { iata: "CTG", name: "Cartagena" },
    ],
  }),
}))

jest.mock("@/app/utils/paginationUtils", () => ({
  ITEMS_PER_PAGE: 10,
  calculateTotalPages: (len: number) => (len === 0 ? 1 : Math.ceil(len / 10)),
  getPaginatedItems: (items: any[], page: number) =>
    items.slice((page - 1) * 10, page * 10),
  validatePage: (page: number, total: number) =>
    Math.min(Math.max(page, 1), total),
}))

jest.mock("@/app/utils/filterUtils", () => ({
  filterAirports: (airports: any[], term: string) =>
    airports.filter(
      (a) =>
        a.name.toLowerCase().includes(term.toLowerCase()) ||
        a.iata.toLowerCase().includes(term.toLowerCase())
    ),
}))

describe("useAirportStore", () => {
  beforeEach(() => {

    useAirportStore.getState().reset()
  })

  test("estado inicial correcto", () => {
    const state = useAirportStore.getState()

    expect(state.allAirports).toEqual([])
    expect(state.filteredAirports).toEqual([])
    expect(state.currentAirports).toEqual([])
    expect(state.currentPage).toBe(1)
    expect(state.totalPages).toBe(1)
    expect(state.searchTerm).toBe("")
    expect(state.inputValue).toBe("")
  })

  test("fetchAllAirports carga los aeropuertos correctamente", async () => {
    await act(async () => {
      await useAirportStore.getState().fetchAllAirports()
    })

    const state = useAirportStore.getState()

    expect(state.allAirports.length).toBe(3)
    expect(state.filteredAirports.length).toBe(3)
    expect(state.currentAirports.length).toBe(3)
    expect(state.totalPages).toBe(1)
    expect(state.loading).toBe(false)
  })

  test("setInputValue actualiza el input", () => {
    act(() => {
      useAirportStore.getState().setInputValue("bog")
    })

    expect(useAirportStore.getState().inputValue).toBe("bog")
  })

  test("search filtra correctamente", async () => {
    await act(async () => {
      await useAirportStore.getState().fetchAllAirports()
    })

    act(() => {
      useAirportStore.getState().setInputValue("med")
      useAirportStore.getState().search()
    })

    const { filteredAirports, currentAirports, searchTerm } =
      useAirportStore.getState()

    expect(filteredAirports.length).toBe(1)
    expect(filteredAirports[0].iata).toBe("MDE")
    expect(currentAirports.length).toBe(1)
    expect(searchTerm).toBe("med")
  })

  test("clearSearch limpia búsqueda", async () => {
    await act(async () => {
      await useAirportStore.getState().fetchAllAirports()
    })

    act(() => {
      useAirportStore.getState().setInputValue("bog")
      useAirportStore.getState().search()
      useAirportStore.getState().clearSearch()
    })

    const state = useAirportStore.getState()

    expect(state.filteredAirports.length).toBe(3)
    expect(state.inputValue).toBe("")
    expect(state.searchTerm).toBe("")
    expect(state.currentPage).toBe(1)
  })

  test("goToPage cambia correctamente de página", async () => {
    await act(async () => {
      await useAirportStore.getState().fetchAllAirports()
    })

    act(() => {
      useAirportStore.getState().goToPage(1)
    })

    expect(useAirportStore.getState().currentPage).toBe(1)
  })

  test("nextPage avanza si es posible", async () => {
    await act(async () => {
      await useAirportStore.getState().fetchAllAirports()
    })

    act(() => {
      useAirportStore.setState({ totalPages: 3 }) // simular más páginas
      useAirportStore.getState().nextPage()
    })

    expect(useAirportStore.getState().currentPage).toBe(2)
  })

  test("previousPage retrocede si es posible", () => {
  act(() => {
    useAirportStore.setState({ currentPage: 3, totalPages: 3 })
    useAirportStore.getState().previousPage()
  })

  expect(useAirportStore.getState().currentPage).toBe(2)
})

  test("reset limpia todo", () => {
    act(() => {
      useAirportStore.setState({
        allAirports: [{ iata: "BOG", name: "Bogota" }],
        currentPage: 5,
        inputValue: "hola",
      })
      useAirportStore.getState().reset()
    })

    const state = useAirportStore.getState()

    expect(state.allAirports).toEqual([])
    expect(state.currentPage).toBe(1)
    expect(state.inputValue).toBe("")
  })
})
