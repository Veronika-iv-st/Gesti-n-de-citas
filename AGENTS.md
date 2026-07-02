# AGENTS.md

## Objetivo
Construir una app tipo Airtable para gestión de citas y recursos (clientes, citas, empleados, salas y servicios) con asignaciones y calendario (general y por trabajador), incluyendo tablero tipo tabla para mover/reasignar citas.

## Stack elegido
- Backend: Node.js + NestJS (REST) + Prisma ORM
- DB: PostgreSQL
- Frontend: React + Vite
- UI: FullCalendar (calendarios), TanStack Table (tabla), dnd-kit (drag & drop)
- Auth: JWT (access/refresh) + roles
- Realtime: WebSocket (Socket.IO) para actualizaciones de agenda

## Alcance inicial (MVP)
- Importar datos desde una URL del cliente.
- Modelar entidades: Clientes, Citas, Empleados, Salas, Servicios, Usuarios.
- Permitir asignaciones y reasignaciones entre entidades (ej. cita ↔ empleado, cita ↔ sala, cita ↔ servicio, cita ↔ cliente).
- Vistas frontend:
  - Calendario general.
  - Calendario por trabajador.
  - Tabla editable para mover/reasignar citas.
  - Cola de citas sin asignar (autoasignación manual por empleados).

## Entidades y relaciones (borrador)
- Cliente
  - id, nombre, contacto, notas
- Empleado
  - id, nombre, rol, disponibilidad
- Sala
  - id, nombre, capacidad
- Servicio
  - id, nombre, duración, requisitos
- Cita
  - id, cliente_id, empleado_id (nullable), sala_id (nullable), servicio_id, inicio, fin, estado
- Usuario
  - id, email, rol, empleado_id (nullable)

Relaciones clave:
- Un cliente tiene muchas citas.
- Una cita puede tener 0..1 empleado asignado.
- Una cita puede tener 0..1 sala asignada.
- Una cita debe tener 1 servicio.
- Un empleado puede tener muchas citas.
- Un usuario puede representar a un empleado.

## Flujo de datos (alto nivel)
1) Ingesta desde URL cliente -> normalización -> persistencia.
2) Backend expone API para consultas y mutaciones (asignar, mover, reasignar).
3) Frontend consume API y sincroniza cambios en tiempo real o por polling.

## Estructura del proyecto (propuesta)
- backend/
  - src/
    - modules/
      - clients/
      - appointments/
      - employees/
      - rooms/
      - services/
      - users/
      - auth/
    - ingest/
    - scheduling/
    - db/
    - api/
  - tests/
- frontend/
  - src/
    - views/
      - calendar/
      - calendar-worker/
      - unassigned-queue/
      - table-board/
    - components/
    - state/
    - api/
- docs/
  - requirements.md
  - data-model.md
  - api-spec.md

## Reglas funcionales mínimas
- No solapar citas para un mismo empleado/sala.
- Cambios en asignaciones deben reflejarse en calendarios y tabla.
- Citas sin empleado deben aparecer en cola de no asignadas.
- Permitir drag/drop o edición directa en tabla para reasignar.

## Fases de entrega
1) Esqueleto de proyecto + DB + auth básica.
2) CRUD de entidades y reglas de solape.
3) Ingesta desde URL del cliente.
4) Frontend: calendario general + cola no asignadas.
5) Frontend: calendario por trabajador + tabla editable.
6) Realtime + permisos finos + hardening.

## Próximos pasos sugeridos
1) Validar entidades, campos y reglas de negocio.
2) Definir API mínima (CRUD + asignaciones).
3) Generar esqueleto del stack elegido.
4) Definir UX de calendario y tabla.
