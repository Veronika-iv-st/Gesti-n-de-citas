# requirements.md

## Roles
- admin: controla todo
- manager: gestiona agenda y recursos
- empleado: ve su calendario y puede asignar citas sin asignar

## Requisitos funcionales
- CRUD de clientes, empleados, salas, servicios, usuarios.
- CRUD de citas con reglas de solape por empleado y sala.
- Asignar y reasignar cita a empleado y sala.
- Cola de citas sin asignar visible por empleados.
- Calendario general y calendario por trabajador.
- Tabla editable con drag/drop o edición rápida.
- Importación de datos desde URL del cliente (Microsoft Forms).
- Auditoría básica (quién asignó, cuándo).
- Reasignación libre de servicios, empleados y salas en cualquier momento.
- Asignación por email del empleado (assignee_email) desde lista.
- Integración con n8n conectado a la base de datos.

## Requisitos no funcionales
- Respuesta API < 300ms para lecturas normales.
- Manejo de concurrencia (evitar doble asignación).
- Seguridad: JWT, contraseñas hasheadas, roles.
- Logs de errores y trazas de asignación.

## Supuestos
- Horarios por zona local del negocio.
- Una cita tiene un único servicio principal.
- Se permite cita sin empleado/sala inicialmente.

## Datos iniciales (empleados)
- ALEJANDRO
- EVA
- GRACIELLA
- GERARDO
- SERGIO
- MARIA
- MARIA SEGOVIA
- MARIA ANGELES

## Datos iniciales (servicios)
- ACTA PRECONTRACTUAL
- COMPRAVENTA
- PRESTAMO
- PODER
- ACTA
- JURA NACIONALIDAD
- PAREJA HECHO
- CAPITULACIONES MATRIMONIALES
- EXPEDIENTE MATRIMONIAL
- MATRIMONIO / DIVORCIO
- MERCANTIL *
- POLIZA

## Datos iniciales (salas)
- SALA 1
- SALA 2
- SALA 3
- SALA 4
- SALA 5

## Estados de cita
- agendado
- sin_agendar
- sin_categorizar
- confirmado
- en_progreso
- concluido
