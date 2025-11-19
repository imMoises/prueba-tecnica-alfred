import { Airport } from "@/types/AirportTypes";

export const filterAirports = (airports: Airport[], searchTerm: string): Airport[] => {
  if (!searchTerm.trim()) return airports;

  const term = searchTerm.toLowerCase();
  return airports.filter((airport) => {
    return (
      airport.airport_name?.toLowerCase().includes(term) ||
      airport.iata_code?.toLowerCase().includes(term)
    );
  });
};