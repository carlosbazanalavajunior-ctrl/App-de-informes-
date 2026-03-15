## Wireframes conceptuales del frontend

### 1. Dashboard inicial

- **Objetivo**: acceso rápido a las funciones principales.
- Componentes:
  - Encabezado con título de la app y usuario autenticado.
  - Cuatro tarjetas principales:
    - “Subir base de datos”
    - “Gestionar alumnos”
    - “Generar informes”
    - “Generar cartas”
  - Sección de “Últimos informes generados” con lista resumida.

Flujo típico:

1. Usuario entra y ve las tarjetas.
2. Hace clic en “Generar informes” o “Generar cartas” según lo que necesite.

### 2. Módulo de datos (alumnos)

- **Objetivo**: ver, filtrar y editar alumnos; importar CSV.
- Componentes:
  - Barra superior con filtros:
    - Búsqueda por nombre.
    - Select de `curso` (`gradeLevel`).
    - Select de `grupo`.
  - Botones:
    - “Importar CSV”
    - “Nuevo alumno”
  - Tabla:
    - Columnas: Nombre, Curso, Grupo, Identificador, Acciones (Editar/Eliminar).
  - Paginación abajo.

Flujo típico:

1. Usuario filtra alumnos por curso/grupo.
2. Selecciona un alumno para ver detalles o editar.
3. Usa “Importar CSV” para subir nuevos registros en lote.

### 3. Pantalla de generación de informes

- **Paso 1 – Elegir modo**
  - Dos tarjetas/botones grandes:
    - “Informe desde base de datos”
    - “Informe libre (sin BD)”

- **Paso 2A – Modo con BD**
  - Controles:
    - Selector de alumno (autocompletar con búsqueda).
    - Selector opcional de grupo/curso.
    - Selector de plantilla (dropdown de `ReportTemplate`).
    - Textarea de “Contexto adicional” (opcional).
    - Selects opcionales para “Idioma” y “Tono”.
  - Botón principal: “Generar informe”.
  - Panel lateral o sección debajo:
    - Vista previa del prompt (opcional) o un resumen de datos que se usarán.

- **Paso 2B – Modo libre**
  - Controles:
    - Selector de tipo: `Informe` o `Carta`.
    - Selector de idioma.
    - Textarea de “Contexto” (detalles del caso, destinatario, etc.).
    - Textarea de “Instrucciones” (tono, longitud, estructura deseada).
  - Botón principal: “Generar”.

- **Paso 3 – Resultado**
  - Área de texto o editor de solo lectura con el contenido generado.
  - Botones:
    - “Copiar”
    - “Descargar (PDF/Word)” (en una iteración posterior; MVP puede ser solo copiar/imprimir).
    - “Guardar informe” (persistir como `GeneratedReport`).

### 4. Vista de informe guardado

- **Objetivo**: consultar informes anteriores.
- Componentes:
  - Lista de informes con filtros por:
    - Alumno
    - Fecha
    - Tipo (informe/carta)
  - Al seleccionar uno:
    - Se muestra contenido completo.
    - Opción de copiar/imprimir.

Estos wireframes servirán como guía para construir las páginas y componentes de Next.js con un estilo académico e interactivo.

