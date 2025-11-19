# Prueba técnica — SkyConnect Explorer

Resumen rápido
- Proyecto Next.js con Tailwind CSS que muestra listados y detalles de aeropuertos.
- Incluye componentes reutilizables, mapa con Leaflet, manejo de zona horaria, y pruebas (Jest + React Testing Library).
- Responsive y con animaciones/transiciones suaves.

Qué se implementó
- UI y navegación:
  - Header responsive con botón de búsqueda (icono en mobile) y panel desplegable.
  - AirportCard responsive (listado).
  - AirportDetails responsive (pestañas: General, Ubicación, Zona Horaria, Estadísticas).

- Mapa:
  - Componente `AirportMap` usando react-leaflet y OpenStreetMap.
  - Fix de iconos de Leaflet compatible con Next.js y render client-only (dynamic imports).
- Tiempo/fecha:
  - Utilidad `formatAirportLocalDateTime(timezone)` que devuelve: `D/M/YYYY, H:MM:SS` usando IANA timezone.
- Geocoding (opcional):
  - Utilidad de reverse-geocoding con Nominatim (si la API no proporciona ciudad).
- Tests:
  - Pruebas unitarias con Jest + React Testing Library (ej. `AirportCard.test.tsx`).
- Accesibilidad y UX:
  - Animaciones y transiciones suaves centralizadas en `globals.css`.
  - Soporte `prefers-reduced-motion`.

Archivos clave
- app/components/Header.tsx
- app/components/AirportCard.tsx
- app/components/AirportMap.tsx
- app/components/AirportDetailsClient.tsx
- app/utils/timeUtils.ts
- app/utils/geoUtils.ts (reverse geocode Nominatim)
- services/airports.ts (consumo API)
- styles/globals.css (animaciones / transitions)
- jest.setup.ts
- jest.config.js
- app/components/__tests__/AirportCard.test.tsx

Dependencias principales
- runtime: next, react, react-dom, tailwindcss
- mapa: react-leaflet, leaflet
- tests: jest, ts-jest, jest-environment-jsdom, @testing-library/react, @testing-library/jest-dom

Instalación (desde la raíz del proyecto)
1. Instalar dependencias:
   npm install

2. Dependencias dev necesarias (si no están):
   npm install --save-dev jest ts-jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom 

3. Dependencias de mapa:
   npm install react-leaflet leaflet

4. Agregar las variables de entorno.


Scripts útiles (package.json)
- dev: npm run dev
- build: npm run build
- start: npm run start
- test: npm test
- test:watch: npx jest --watch

Configuración de Jest (resumen)
- preset: ts-jest
- testEnvironment: jsdom (instalar paquete `jest-environment-jsdom`)

Ejecutar tests
- Ejecutar todos:
  npm test
- Ejecutar un test específico:
  npx jest path/to/file.test.tsx


