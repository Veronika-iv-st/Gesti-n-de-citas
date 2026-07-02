# Proyecto: Agenda tipo Airtable

## Stack
- Backend: Node.js + NestJS + Prisma
- DB: PostgreSQL
- Frontend: React + Vite
- Integraciones: Microsoft Forms (ingesta) + n8n (automatizaciones)

## Flujo de datos
1) Microsoft Forms -> Ingesta -> DB
2) n8n conectado a DB para automatizaciones y notificaciones
3) Frontend consume API del backend (no acceso directo a DB)

## Estructura
- backend/
- frontend/
- infra/
- docs/
