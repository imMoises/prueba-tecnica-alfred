"use client"

import { Airport } from "@/types/AirportTypes";
import Link from "next/link";
import TextGradient from "@/app/components/TextGradient";
import Image from "next/image";
import Avion from "@/public/avion.svg";
import AvionRounded from "@/app/Icons/flight_rounded.svg";

type AirportCardProps = {
  airport: Airport
};

type AirportDetailsProps = {
  title: string
  icon: string
  details: 
  { label: string | null
    value: string | null }[];
};

export const AirportCard = ({ airport}: AirportCardProps) => {
  return (
    <Link href={`${airport.iata_code}`} className="cursor-pointer">
      <article className="w-full md:h-56 h-48 rounded-lg overflow-hidden border border-white flex bg-[linear-gradient(90deg,#3F495F_0%,#0E1934_74%)] md:flex-row flex-col transition-shadow hover:shadow-lg interactive-hover transition-smooth ">
        <div className="md:w-[55%] w-full h-full p-6 flex flex-col justify-between gap-10">
          <div>
            <h3 className="text-lg font-bold text-white">{airport.airport_name}</h3>
            <p className="text-lg text-gray-300 mt-1">{airport.country_name}</p>
          </div>

          <div>
            <TextGradient
              text={
                airport.city_iata_code
                  ? `${airport.city_iata_code}`
                  : `${airport.country_iso2}`
              }
            />
          </div>
        </div>

        

        <div className="md:w-[45%] w-0 relative map-fade">
          <Image
            src={Avion}
            alt="avión"
            className="object-cover w-full h-full opacity-30"
          />

          <div className="absolute top-3 right-3 rounded-full w-8 h-8 flex items-center justify-center transition-smooth">
            <Image
              src={AvionRounded}
              alt="icono vuelo"
              className="w-8 h-8"
            />
          </div>
        </div>
      </article>
    </Link>
  );
};

const ItemDetail = ({ label, value }: { label?: string | null; value: string | null }) => (
  <div>
    {label
      ? <span className="font-bold text-white text-lg">{label}:</span>
      : null}
    <span className="text-lg text-white">{label ? " " : ""}{value}</span>
  </div>
);

export const AirportDetails = ({
  title,
  icon,
  details,
}: AirportDetailsProps) => (
  <article className="w-full bg-[linear-gradient(90deg,#3F495F_0%,#0E1934_74%)] rounded-lg overflow-hidden border border-white flex flex-col md:flex-row">

    <div className="flex-1 p-6 flex flex-col gap-5">
      <div className="flex flex-row items-center gap-4">
        <Image src={icon} width={40} height={40} alt="icono información" />
        <TextGradient text={title} className="text-2xl" />
      </div>
      <div className="space-y-2">
        {details.map((detail, index) => (
          <ItemDetail key={index} label={detail.label} value={detail.value} />
        ))}
      </div>
    </div>

    <div className="md:w-5/12 w-full relative">
    <div className="absolute inset-0">
      <Image
        src={Avion}
        alt="avión"
        fill
        className="object-cover w-full h-full opacity-30"
      />
    </div>
    </div>
  </article>
);

