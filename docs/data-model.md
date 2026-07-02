# data-model.md

## Esquema (borrador)

### users
- id (uuid)
- email (unique)
- password_hash
- role (admin|manager|empleado)
- employee_id (nullable)
- created_at

### employees
- id (uuid)
- name
- role
- availability_json
- created_at

### clients
- id (uuid)
- nombre
- apellidos
- telefono
- correo
- created_at

### rooms
- id (uuid)
- name
- capacity

### services
- id (uuid)
- name
- duration_minutes
- requirements_json

### appointments
- id (uuid)
- public_id (unique)  # cliente+servicio+fecha (YYYYMMDD)
- client_id
- employee_id (nullable)
- room_id (nullable)
- service_id
- start_at
- end_at
- status (agendado|sin_agendar|sin_categorizar|confirmado|en_progreso|concluido)
- notes (nullable)
- assignee_email (nullable)
- created_by_user_id
- assigned_by_user_id (nullable)
- created_at
- updated_at

## Índices recomendados
- appointments(start_at)
- appointments(employee_id, start_at)
- appointments(room_id, start_at)
- appointments(status)
- appointments(public_id)
- clients(correo)

## Reglas
- No solapar: (employee_id, start_at..end_at) y (room_id, start_at..end_at)
- end_at = start_at + duration_minutes (por defecto servicio)
- public_id = cliente + servicio + fecha (YYYYMMDD)
