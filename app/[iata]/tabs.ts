export type Tab = "general" | "ubicacion" | "zona-horaria" | "estadisticas"

interface TabItem {
  id: Tab
  label: string
}

export const TABS:TabItem[] = [
    { id: "general", label: "General" },
    { id: "ubicacion", label: "Ubicación" },
    { id: "zona-horaria", label: "Zona Horaria" },
    { id: "estadisticas", label: "Estadísticas" },
  ]