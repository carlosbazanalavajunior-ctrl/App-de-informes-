## Modelo de dominio académico

### Entidades principales

- **User**
  - `id` (string/UUID)
  - `name` (string)
  - `email` (string, único)
  - `role` (enum: `admin`, `teacher`)
  - `passwordHash` (string)

- **Student**
  - `id` (string/UUID)
  - `firstName` (string)
  - `lastName` (string)
  - `fullName` (string, derivado u obtenido)
  - `identifier` (string, opcional: DNI/matrícula)
  - `gradeLevel` (string, por ejemplo: `1º ESO`, `2º Bachillerato`)
  - `group` (string, por ejemplo: `A`, `B`)

- **Teacher** (opcional en el MVP, pero previsto)
  - `id` (string/UUID)
  - `name` (string)
  - `email` (string)

- **Subject**
  - `id` (string/UUID)
  - `name` (string)
  - `code` (string, opcional)

- **Enrollment**
  - `id` (string/UUID)
  - `studentId` (FK → Student)
  - `subjectId` (FK → Subject)
  - `academicYear` (string, por ejemplo: `2025-2026`)

- **Grade**
  - `id` (string/UUID)
  - `enrollmentId` (FK → Enrollment)
  - `term` (string, por ejemplo: `Trimestre 1`, `Final`)
  - `numericValue` (number, 0–10 o escala equivalente)
  - `textValue` (string, opcional: `Aprobado`, `Sobresaliente`, etc.)

- **Indicator**
  - `id` (string/UUID)
  - `studentId` (FK → Student)
  - `name` (string, por ejemplo: `Participación`, `Responsabilidad`)
  - `value` (string/number, por ejemplo: `Alta`, `Media`, `Baja` o 1–5)
  - `term` (string, opcional)

- **ReportTemplate**
  - `id` (string/UUID)
  - `name` (string, por ejemplo: `Informe trimestral individual`)
  - `type` (enum: `report`, `letter`)
  - `language` (string: `es`, `en`, etc.)
  - `body` (string, texto con placeholders tipo `{student_name}`, `{average_grade}`, `{strengths}`, `{areas_to_improve}`)
  - `description` (string, opcional)

- **ReportRequest**
  - `id` (string/UUID)
  - `requestedByUserId` (FK → User)
  - `studentId` (FK → Student, opcional si es informe de grupo o libre)
  - `group` (string, opcional para informes de grupo)
  - `templateId` (FK → ReportTemplate, opcional en modo libre)
  - `mode` (enum: `from_db`, `free`)
  - `createdAt` (datetime)
  - `status` (enum: `pending`, `completed`, `failed`)

- **GeneratedReport**
  - `id` (string/UUID)
  - `reportRequestId` (FK → ReportRequest)
  - `content` (string, texto completo generado por el modelo)
  - `modelName` (string, por ejemplo: `openrouter/gpt-4.1`)
  - `createdAt` (datetime)

### Relaciones clave

- Un **User** puede crear muchos **ReportRequest**.
- Un **Student**:
  - Tiene muchas **Enrollment** (una por asignatura/año).
  - Tiene muchas **Grade** a través de **Enrollment**.
  - Tiene muchos **Indicator**.
- Un **Subject** se relaciona con muchos **Enrollment**.
- Una **Enrollment** tiene muchas **Grade** (por término/evaluación).
- Un **ReportTemplate** puede ser usado en muchos **ReportRequest**.
- Un **ReportRequest** tiene un solo **GeneratedReport** (para el MVP).

### Casos de uso soportados por el modelo

- Generar un informe individual desde BD:
  - Seleccionar `Student` y (opcionalmente) `Subject`/`grupo`.
  - Recuperar sus `Grade` e `Indicator`.
  - Calcular agregados (por ejemplo, media de notas, resumen de indicadores).
  - Rellenar placeholders de una `ReportTemplate`.
  - Enviar prompt a OpenRouter y guardar un `GeneratedReport`.

- Generar un informe/carta libre:
  - Crear un `ReportRequest` con `mode = free` sin necesidad de `Student`.
  - Incluye contexto libre, objetivo, tono, idioma en el prompt hacia OpenRouter.

Este modelo podrá ajustarse iterativamente, pero sirve como base sólida para el MVP de informes y cartas académicas.

