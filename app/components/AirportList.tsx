"use client"
import { useEffect } from "react";
import { useAirportStore } from "@/app/store/useAirportStore";
import {AirportCard} from "./AirportCard";

const AirportList = () => {
  const { currentAirports, loading, error, fetchAllAirports } = useAirportStore()

  useEffect(() => {
    fetchAllAirports()
  }, [])

  if (loading) return <div className="py-8 text-center text-white">Cargando aeropuertos...</div>
  if (error) return <div className="py-8 text-center text-red-400">Error: {error}</div>
  if (currentAirports.length === 0) return <div className="py-8 text-center text-white">No hay aeropuertos disponibles</div>

  return (
    <section className="grid lg:grid-cols-2 grid-cols-1 gap-6 mt-5">
      {currentAirports.map((airport) => (
        <AirportCard airport={airport} key={airport.iata_code} />
      ))}
    </section>
  );
};

export default AirportList