/**
 * @jest-environment jsdom
 */

import { render, screen, fireEvent } from "@testing-library/react"
import SearchBar from "@/app/components/SearchBar"

// Mock Zustand store
jest.mock("@/app/store/useAirportStore", () => ({
  useAirportStore: jest.fn()
}))

import { useAirportStore } from "@/app/store/useAirportStore"

describe("SearchBar Component", () => {
  const mockSetInputValue = jest.fn()
  const mockSearch = jest.fn()

  beforeEach(() => {
    ;(useAirportStore as jest.Mock).mockReturnValue({
      inputValue: "",
      setInputValue: mockSetInputValue,
      search: mockSearch
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  test("renders the input correctly", () => {
    render(<SearchBar />)

    const input = screen.getByPlaceholderText("Buscar aeropuertos...")
    expect(input).toBeInTheDocument()
  })

  test("updates input value on change", () => {
    render(<SearchBar />)

    const input = screen.getByPlaceholderText("Buscar aeropuertos...")

    fireEvent.change(input, { target: { value: "Bogota" } })

    expect(mockSetInputValue).toHaveBeenCalledTimes(1)
    expect(mockSetInputValue).toHaveBeenCalledWith("Bogota")
  })

  test("calls search() when pressing Enter", () => {
    render(<SearchBar />)

    const input = screen.getByPlaceholderText("Buscar aeropuertos...")

    fireEvent.keyDown(input, { key: "Enter", code: "Enter" })

    expect(mockSearch).toHaveBeenCalledTimes(1)
  })

  test("does NOT call search() when pressing any key other than Enter", () => {
    render(<SearchBar />)

    const input = screen.getByPlaceholderText("Buscar aeropuertos...")

    fireEvent.keyDown(input, { key: "a", code: "KeyA" })

    expect(mockSearch).not.toHaveBeenCalled()
  })
})
