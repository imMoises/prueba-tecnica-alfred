"use client"

import React from "react"
import dynamic from "next/dynamic"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"


if (typeof L !== "undefined") {
 
  try {
    delete (L.Icon.Default.prototype as any)._getIconUrl
  } catch (e) {
    L.Icon.Default.mergeOptions({ iconRetinaUrl: "", iconUrl: "", shadowUrl: "" })
  }

  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  })
}

type Props = {
  lat: number | string
  lng: number | string
  label?: string
  zoom?: number
}

export default function AirportMap({ lat, lng, label, zoom = 10 }: Props) {
  const nLat = Number(lat)
  const nLng = Number(lng)


  if (!isFinite(nLat) || !isFinite(nLng)) return null

  return (
    <div className="w-full h-64 rounded-lg overflow-hidden border border-white/20 mt-6">
      <MapContainer
        center={[nLat, nLng]}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[nLat, nLng]}>
          <Popup>{label || "Ubicación del aeropuerto"}</Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}