"use client"

import { Airport } from '@/types/AirportTypes'
import { AirportDetails } from '@/app/components/AirportCard'
import TextGradient from '../components/TextGradient';
import { TABS, Tab} from './tabs';
import { useState } from 'react';
import InfoIcon from '@/app/Icons/info_circle.svg';
import LocationIcon from '@/app/Icons/map_point.svg';
import TimezoneIcon from '@/app/Icons/global.svg';
import ClockIcon from '@/app/Icons/clock.svg';
import { formatAirportLocalDateTime } from '@/app/utils/timeUtils';
import AirportMap from '../components/AirportMap';

type Props = { airport: Airport }

const AirportDetailsClient = ({airport}: Props) => {

  const [activeTab, setActiveTab] = useState<Tab>("general")

  return (
    <>
    <div className='text-center mt-3 mb-8'>
      <TextGradient text={airport.airport_name} className='text-2xl md:text-6xl'/>
    </div>

    

      <div 
      className="flex  md:gap-3 gap:1  md:px-2 overflow-hidden md:py-1 p-1 rounded-lg bg-gray-700 mb-4 md:mb-8" 
      >   
      {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              disabled={tab.id === 'estadisticas'}
              className={`md:px-6 px-3 py-2 shrink-0 w-1/4 rounded-lg font-semibold md:font-bold transition text-xs md:text-lg disabled:cursor-not-allowed ${
                activeTab === tab.id
                  ? 'bg-blue-primary text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
      
        </div>
  

    {
      activeTab === "general" && (
        <AirportDetails
          title="Información General"
          icon={InfoIcon}
          details={[
            { label: "Código IATA", value: airport.iata_code },
            { label: "Código ICAO", value: airport.icao_code },
            { label: "País", value: `${airport.country_name} (${airport.country_iso2})` },
            { label: "Ciudad IATA", value: airport.city_iata_code },
            { label: "Teléfono", value: airport.phone_number || "No disponible" },
          ]}
        />
      )
    }
    {
      activeTab === "ubicacion" && (
        <div className='flex flex-col gap-2' >

        <AirportDetails
        title="Ubicación"
        icon={LocationIcon}
        details={[
          {label: "Latitud", value: airport.latitude },
          {label: "Longitud", value: airport.longitude },
          {label: "ID Geoname", value: airport.geoname_id },  
        ]} 
        />
        <AirportMap lat={Number(airport.latitude)} lng={Number(airport.longitude)} label={airport.airport_name} />
        </div>
      )
    }
    {
      activeTab === "zona-horaria" && (
      <div className='flex flex-col gap-6 ' >

        <AirportDetails
          title="Zona Horaria"
          icon={TimezoneIcon}
          details={[
            { label: "Zona Horaria", value: airport.timezone },
            { label: "GMT", value: airport.gmt},
          ]}
          />
        <AirportDetails
          title="Hora Local"
          icon={ClockIcon}
          details={[
            { label: null, value: formatAirportLocalDateTime(airport.timezone) },
          ]}
          />
        </div>

      )
    }
    
    </>
  )
}

export default AirportDetailsClient