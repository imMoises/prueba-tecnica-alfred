import { Airport } from "./AirportTypes"

export interface AirportResponse {
    data: Airport[],
    pagination:{
        offset : string,
        limit : string,
        count : string,
        total: string
    },
    
}