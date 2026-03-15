# Auditoría del proyecto – Generador de informes y cartas académicas

**Fecha:** 2026-03-14  
**Objetivo:** Identificar qué falta para que la aplicación funcione de punta a punta según `api-design.md` y `domain-model.md`.

---

## 1. Resumen ejecutivo

| Área | Estado | Prioridad |
|------|--------|-----------|
| Backend – Generación libre (OpenRouter) | ✅ Operativo | - |
| Backend – Build y tipos | ✅ Corregido (tipos Multer) | - |
| Frontend – Pestañas y mensajes | ✅ Corregido (tab "Subir datos", mensaje documentos) | - |
| API según contrato | Parcial (falta validación DTO, formato error) | Media |
| Base de datos (Prisma) | Schema listo, no integrado en app | Alta |
| Endpoints faltantes (API) | Muchos (students CRUD, templates, reports from-db, GET report) | Alta |
| Import CSV real | Solo simulado | Alta |
| Persistencia de informes | No (solo en memoria/response) | Alta |
| Variables de entorno | Backend sin `dotenv` en package.json | Baja |

---

## 2. Lo que ya funciona

- **POST /api/reports/generate-free**  
  Genera texto vía OpenRouter con `type`, `language`, `context`, `instructions`. Respuesta con `data: { id, content, createdAt }` y `error: null`. Requiere `OPENROUTER_API_KEY` en `.env`.

- **POST /api/students/import**  
  Acepta multipart con `file` (CSV). Respuesta simulado: `importedCount: 0`, `fileName`. No persiste en BD.

- **POST /api/documents/upload**  
  Acepta multipart con `files` (PDF/Word). Valida MIME y devuelve lista de aceptados. No persiste contenido.

- **Frontend (Next.js)**  
  Tres pestañas: generación libre, subir CSV, subir documentos. Llama a los tres endpoints. Corregido: estilo del tab "Subir datos (CSV)" y mensaje de éxito de documentos (`json.data.count` en lugar de `json.data.fileName`).

- **Prisma**  
  `prisma/schema.prisma` alineado con el modelo de dominio (User, Student, Teacher, Subject, Enrollment, Grade, Indicator, ReportTemplate, ReportRequest, GeneratedReport). No está conectado a ningún módulo NestJS (PrismaModule/PrismaService no se usan en rutas).

- **CORS**  
  Configurado con `FRONTEND_ORIGIN` (por defecto `http://localhost:3000`).

- **Tests**  
  `npm test` en backend pasa (1 test en `app.controller.spec.ts`).

---

## 3. Lo que falta para que funcione “en todo sentido”

### 3.1 Backend – Dependencias y entorno

- **dotenv**  
  `main.ts` usa `import 'dotenv/config'` pero `apps/backend/package.json` no declara `dotenv`. En monorepo puede funcionar por dependencias de otros workspaces; en instalación solo del backend podría fallar.  
  **Acción:** Añadir `"dotenv": "^16.x"` (o la versión que uses) en `dependencies` del backend.

### 3.2 Contrato API (docs/api-design.md)

- **Formato de error**  
  El contrato exige `error: { code: string, message: string }`. Varios controladores solo devuelven `error: { message: string }`.  
  **Acción:** Unificar respuestas de error con `code` (ej. `GENERATION_FAILED`, `NO_FILE`, `INVALID_PAYLOAD`).

- **Validación de entrada**  
  `GenerateFreeDto` no tiene validación (class-validator). Se pueden enviar `type`/`language`/`context` vacíos o inválidos.  
  **Acción:** Añadir `class-validator` y `class-transformer`, usar `ValidationPipe` global y decoradores (`IsIn`, `IsString`, `IsOptional`, etc.) en los DTOs.

- **Respuesta generate-free**  
  El contrato indica `data: { reportId: string, content: string }`. Ahora se devuelve también `id` y `createdAt`. Opcional: alinear exactamente (p. ej. `reportId` en lugar de `id`) o dejar los campos extra documentados.

### 3.3 Endpoints no implementados

Rutas descritas en `api-design.md` que **no existen** en el backend:

| Método | Ruta | Uso |
|--------|------|-----|
| GET | /api/students | Listar alumnos (search, gradeLevel, group, page, pageSize) |
| POST | /api/students | Crear alumno |
| GET | /api/students/:id | Obtener alumno |
| PUT | /api/students/:id | Actualizar alumno |
| DELETE | /api/students/:id | Eliminar alumno |
| (análogo) | /api/subjects, /api/grades, /api/indicators | CRUD según doc |
| GET | /api/templates | Listar plantillas (type, language) |
| POST | /api/templates | Crear plantilla |
| GET/PUT/DELETE | /api/templates/:id | Obtener / actualizar / eliminar plantilla |
| POST | /api/reports/generate-from-db | Generar informe desde BD (templateId, studentId/group, etc.) |
| GET | /api/reports/:id | Obtener informe generado |

Para que la app esté “operativa en todo sentido” según el diseño, hay que implementar al menos:

- CRUD de alumnos (y luego, si se quiere, subjects/grades/indicators).
- CRUD de plantillas.
- **POST /api/reports/generate-from-db** (depende de Prisma + datos en BD).
- **GET /api/reports/:id** (depende de persistir informes).

### 3.4 Base de datos (Prisma)

- **Integración en NestJS**  
  `PrismaService` existe pero está vacío (no extiende `PrismaClient`) y no se inyecta en ningún módulo que exponga rutas.  
  **Acción:**  
  - Generar cliente: `npx prisma generate`.  
  - Implementar `PrismaService` con `extends PrismaClient` y `OnModuleInit`/`OnModuleDestroy` para `connect()`/`disconnect()`.  
  - Exportar `PrismaModule` y importarlo en `AppModule` (y en los módulos que usen BD).

- **Migraciones**  
  Tener la BD creada y migrada: `npx prisma migrate dev` (con `DATABASE_URL` correcta en `.env`).

- **Persistencia de informes**  
  En `ReportsService.generateFree` no se crea `ReportRequest` ni `GeneratedReport` en BD. El contrato y el modelo de dominio asumen persistencia.  
  **Acción:** Crear `ReportRequest` (mode `free`) y `GeneratedReport` en base de datos y devolver `reportId` (y opcionalmente `content`/`createdAt`) desde lo guardado.

### 3.5 Importación CSV real

- **POST /api/students/import**  
  Hoy solo devuelve `importedCount: 0` y el nombre del archivo. Falta: parsear CSV, mapear columnas (con `mapping` opcional), validar filas, insertar/actualizar en tabla `Student` (y si aplica Enrollment/Grade/Indicator).  
  **Acción:** Usar librería de CSV (p. ej. `csv-parse`), validar cabeceras y filas, usar Prisma para crear/actualizar registros y devolver `importedCount` y `errors: Array<{ row, message }>` según el contrato.

### 3.6 Frontend

- **URL del backend**  
  Está hardcodeado `http://localhost:4000` en import CSV y en upload de documentos. La generación libre usa `NEXT_PUBLIC_BACKEND_URL` con fallback al mismo.  
  **Acción:** Usar en todos los fetch la misma variable `NEXT_PUBLIC_BACKEND_URL` (ej. `http://localhost:4000` o `4001` si cambiaste puerto), y documentar en README.

- **Puerto 4000 ocupado**  
  Si el backend corre en otro puerto (p. ej. 4001), hay que tener `BACKEND_PORT=4001` en backend y `NEXT_PUBLIC_BACKEND_URL=http://localhost:4001` en frontend (o en `.env.local`).

### 3.7 Seguridad y buenas prácticas

- **.env**  
  No subir `.env` con API keys ni `DATABASE_URL` real. Tener `.env.example` con claves vacías y documentar qué variables se necesitan.

- **Límites de subida**  
  Considerar límite de tamaño para CSV y para PDF/Word (p. ej. con `express.json`/multer limits) para evitar abusos.

---

## 4. Orden sugerido para dejar la app operativa

1. **Inmediato (para probar todo el flujo actual)**  
   - Añadir `dotenv` al backend.  
   - Unificar URL del backend en el frontend con `NEXT_PUBLIC_BACKEND_URL`.  
   - Arrancar backend (puerto 4000 o 4001) y frontend (3000) y probar generación libre, import CSV simulado y subida de documentos.

2. **Corto plazo**  
   - Conectar Prisma: `PrismaService` real, `prisma generate`, `migrate dev`, importar `PrismaModule` en `AppModule`.  
   - Validación DTOs (class-validator + ValidationPipe) y formato de error con `code`.  
   - Persistir en BD en `generate-free` (ReportRequest + GeneratedReport) y exponer **GET /api/reports/:id**.

3. **Medio plazo**  
   - CRUD alumnos (y opcionalmente subjects, grades, indicators).  
   - Import CSV real a tabla Student (y relaciones si aplica).  
   - CRUD plantillas.  
   - **POST /api/reports/generate-from-db** (lectura de template + datos de alumno/grupo desde BD, llamada a OpenRouter, guardar ReportRequest y GeneratedReport).

4. **Opcional**  
   - Autenticación (User, login) si se quiere restringir quién genera informes.  
   - Extracción de texto de PDF/Word y almacenamiento para uso como contexto en generación.

---

## 5. Cambios ya aplicados en esta auditoría

- **Backend:** Tipado de `DataController` y `DocumentsController`: parámetros de archivo pasados de `Express.Multer.File` a `any` para que el build de TypeScript no falle por falta de tipos de Multer.
- **Frontend:**  
  - Tab "Subir datos (CSV)": estilo activo corregido de `activeTab === "upload"` a `activeTab === "uploadData"`.  
  - Mensaje de éxito en "Subir documentos": uso de `json.data.count` en lugar de `json.data.fileName` (la API devuelve `data.files[]` y `data.count`).

Con esto, el build del backend pasa, el frontend muestra bien las pestañas y los mensajes, y los tres flujos (generar libre, subir CSV, subir documentos) son probables siempre que el backend esté en marcha y `OPENROUTER_API_KEY` sea válida para el primero.
