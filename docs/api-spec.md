# api-spec.md

## Auth
- POST /auth/login
- POST /auth/refresh
- POST /auth/logout

## Clients
- GET /clients
- POST /clients
- GET /clients/:id
- PATCH /clients/:id
- DELETE /clients/:id

## Employees
- GET /employees
- POST /employees
- GET /employees/:id
- PATCH /employees/:id
- DELETE /employees/:id

## Rooms
- GET /rooms
- POST /rooms
- GET /rooms/:id
- PATCH /rooms/:id
- DELETE /rooms/:id

## Services
- GET /services
- POST /services
- GET /services/:id
- PATCH /services/:id
- DELETE /services/:id

## Appointments
- GET /appointments?from=&to=&employeeId=&status=
- POST /appointments
- GET /appointments/:id
- PATCH /appointments/:id
- DELETE /appointments/:id
- POST /appointments/:id/assign-employee
- POST /appointments/:id/assign-room
- POST /appointments/:id/unassign
- POST /appointments/:id/move

## Users
- GET /users
- POST /users
- GET /users/:id
- PATCH /users/:id
- DELETE /users/:id

## Ingest
- POST /ingest/url
  - body: { url }
