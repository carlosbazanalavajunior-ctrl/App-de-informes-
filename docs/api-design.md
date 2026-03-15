## Diseño de API (contrato frontend–backend)

Formato general de respuesta JSON:

- Éxito:
  - `{ "data": ..., "error": null }`
- Error:
  - `{ "data": null, "error": { "code": string, "message": string } }`

---

### 1. DataService – Alumnos, asignaturas, calificaciones, indicadores

#### 1.1. Importar alumnos desde CSV

- **POST** `/api/students/import`
- Body (multipart/form-data o JSON con URL/local path; MVP: multipart con archivo):
  - `file`: CSV
  - `mapping`: objeto opcional para mapear columnas → campos (`firstName`, `lastName`, `gradeLevel`, etc.)
- Respuesta:
  - `data`: `{ importedCount: number, errors: Array<{ row: number; message: string }> }`

#### 1.2. Listar alumnos

- **GET** `/api/students`
- Query params:
  - `search` (string, opcional)
  - `gradeLevel` (string, opcional)
  - `group` (string, opcional)
  - `page` (number, opcional)
  - `pageSize` (number, opcional)
- Respuesta:
  - `data`: `{ items: Student[], total: number, page: number, pageSize: number }`

#### 1.3. CRUD de alumnos

- **POST** `/api/students`
  - Body: `Student` sin `id`.
- **GET** `/api/students/:id`
  - Respuesta: `data: Student`
- **PUT** `/api/students/:id`
  - Body: campos editables de `Student`.
- **DELETE** `/api/students/:id`
  - Respuesta: `data: { deleted: true }`

*(Rutas análogas se aplican a `subjects`, `grades`, `indicators` con sus respectivos esquemas.)*

---

### 2. TemplatesService – Plantillas de informes y cartas

#### 2.1. Listar plantillas

- **GET** `/api/templates`
- Query params:
  - `type` (string, opcional: `report` o `letter`)
  - `language` (string, opcional)
- Respuesta:
  - `data`: `Template[]`

#### 2.2. Crear plantilla

- **POST** `/api/templates`
- Body:
  - `name`: string
  - `type`: `"report" | "letter"`
  - `language`: string
  - `body`: string (texto con placeholders)
  - `description`?: string
- Respuesta:
  - `data`: `Template`

#### 2.3. Obtener/actualizar/eliminar plantilla

- **GET** `/api/templates/:id`
- **PUT** `/api/templates/:id`
  - Body: campos actualizables (`name`, `type`, `language`, `body`, `description`).
- **DELETE** `/api/templates/:id`
  - Respuesta: `data: { deleted: true }`

---

### 3. ReportsService – Generación de informes y cartas

#### 3.1. Generar informe/carta desde base de datos

- **POST** `/api/reports/generate-from-db`
- Body:
  - `templateId`: string
  - `studentId`?: string
  - `group`?: string
  - `extraContext`?: string (texto adicional que aporte información al modelo)
  - `options`?: `{ language?: string; tone?: string }`
- Flujo backend:
  - Valida existencia de `template` y `student`/`group`.
  - Recupera del modelo de dominio: `Grades`, `Indicators`, etc.
  - Construye prompt a partir de plantilla + datos.
  - Crea `ReportRequest` (`mode = "from_db"`).
  - Llama a OpenRouter y guarda `GeneratedReport`.
- Respuesta:
  - `data`: `{ reportId: string, content: string }`

#### 3.2. Generar informe/carta en modo libre

- **POST** `/api/reports/generate-free`
- Body:
  - `type`: `"report" | "letter"`
  - `language`: string
  - `context`: string (descripción del caso, alumno, etc.)
  - `instructions`?: string (tono, extensión, estructura deseada)
- Flujo backend:
  - Crea `ReportRequest` (`mode = "free"`).
  - Construye prompt sin depender de BD.
  - Llama a OpenRouter y guarda `GeneratedReport`.
- Respuesta:
  - `data`: `{ reportId: string, content: string }`

#### 3.3. Obtener informe generado

- **GET** `/api/reports/:id`
- Respuesta:
  - `data`: `{ id: string, content: string, createdAt: string, templateId?: string, studentId?: string }`

---

### 4. Tipos compartidos (esquema TypeScript simplificado)

```ts
export type Student = {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  identifier?: string;
  gradeLevel: string;
  group: string;
};

export type Template = {
  id: string;
  name: string;
  type: "report" | "letter";
  language: string;
  body: string;
  description?: string;
};

export type GeneratedReport = {
  id: string;
  reportRequestId: string;
  content: string;
  modelName: string;
  createdAt: string;
};
```

Este documento sirve como contrato inicial para implementar los controladores de NestJS y los clientes HTTP del frontend.

