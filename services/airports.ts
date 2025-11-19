"use server"

import { AirportResponse } from "@/types/AirportResponse"

const API_URL = process.env.API_URL_AVIONSTACK
const API_KEY = process.env.API_KEY_AVIONSTACK

if (!API_KEY) {
  console.warn("[airportsService] AVIATIONSTACK_API_KEY no encontrada en env")
}

export const getAirports = async () => {
const response = await fetch(`${API_URL}?access_key=${API_KEY}&limit=10000`)
  if (!response.ok) {
    throw new Error("Error fetching airports data")
  }

  const data: AirportResponse = await response.json()
  
  return {
    airports: data.data || [],
  }
}

export const getAirportByIATA = async (iata: string) => {
  if (!iata) throw new Error("El código IATA es requerido")

  const URL = `${API_URL}?access_key=${API_KEY}&iata_code=${iata}`

  try {
    const res = await fetch(URL, {
      method: 'GET',
      cache: 'no-cache',
    })
    if (!res.ok) {
      throw new Error("Error fetching airport data")
    }
    const data = await res.json()
    return data?.data[0] ?? null
  } catch (error) {
    console.error("Error fetching airport by IATA:", error)
    return null
  }
}

