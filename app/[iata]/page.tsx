import { getAirportByIATA } from "@/services/airports"
import Link from "next/link"
import AirportDetailsClient from "@/app/[iata]/AirportDetailsClient"

export default async function AirportDetails({params}:{params: {iata:string}}){
  const {iata} = await params
  const airport = await getAirportByIATA(iata)

  if (!airport) {
    return (
      <div className="py-8 text-center">
        <p className="text-white">Aeropuerto no encontrado</p>
        <Link href="/">Volver</Link>
      </div>
    );
  }

  return (
    <AirportDetailsClient airport={airport} />
  )
}
