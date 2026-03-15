---
name: database-tracking
description: "Use when: auditing databases, documenting database structure, investigating data patterns, generating database reports, extracting database metadata, analyzing schema relationships, or tracking database changes. Produces comprehensive database information reports with investigation results."
---

# Database Tracking Skill

## Overview
Este skill proporciona un workflow completo para rastrear, investigar y documentar información de cualquier base de datos según los requerimientos del usuario.

## When to Use This Skill
- **Auditorías**: Documentar estructura, tablas, campos y relaciones
- **Investigación**: Analizar patrones de datos, validar integridad
- **Reportes**: Generar documentación exhaustiva de BDs
- **Análisis**: Examinar metadatos, estadísticas y dependencias
- **Cambios**: Rastrear modificaciones, versionamiento, historia

## Workflow Completo

### 📋 Fase 1: Clarificación de Requerimientos
*Decisión: ¿Qué necesita investigar exactamente?*

**Preguntas clave:**
1. **Tipo de BD**: ¿SQL (MySQL, PostgreSQL, SQL Server), NoSQL (MongoDB, Firebase), otra?
2. **Scope**: ¿BD completa o tablas/colecciones específicas?
3. **Información requerida**:
   - [ ] Estructura (tablas, campos, tipos de datos)
   - [ ] Relaciones (foreign keys, índices)
   - [ ] Datos (registros, estadísticas, muestreos)
   - [ ] Metadatos (constraints, triggers, vistas)
   - [ ] Rendimiento (tamaños, queries lentas)
   - [ ] Seguridad (permisos, roles)
   - Otra: _______

4. **Formato de salida**: ¿Documentación MD, JSON, SQL, Excel, otra?
5. **Conexión**: ¿Disponible para conectar? Credenciales compartidas seguramente

---

### 🔍 Fase 2: Recopilación de Información
*Decisión: ¿Acceso directo a BD o reversión de ingeniería de código?*

**Opción A: Acceso Directo (BD disponible)**
```sql
-- Ejecutar contra la BD target
-- Metadatos de tablas
SELECT * FROM information_schema.tables;
SELECT * FROM information_schema.columns;

-- Relaciones y constraints
SELECT * FROM information_schema.key_column_usage;

-- Estadísticas
SELECT table_name, row_count FROM statistics;
```

**Opción B: Reversión de Ingeniería (código fuente)**
- Analizar migraciones SQL
- Inspeccionar ORM models (Sequelize, Prisma, SQLAlchemy)
- Extraer esquemas de tipos TypeScript/Python
- Documentar desde comentarios de código

**Opción C: Hybrid (Documentación existente)**
- ERDs (Entity-Relationship Diagrams)
- Documentación de API
- README de base de datos
- Wiki del proyecto

---

### 📊 Fase 3: Análisis e Investigación
*Procesamiento según tipo de investigación*

**3A. Estructura y Esquema**
- [ ] Listar todas las tablas/colecciones
- [ ] Documentar cada campo (nombre, tipo, nullable, default)
- [ ] Mapear relaciones (1-to-1, 1-to-many, many-to-many)
- [ ] Identificar primary/foreign keys
- [ ] Documentar índices y constrains

**3B. Integridad de Datos**
- [ ] Validar referencias (orphaned records)
- [ ] Detectar duplicados
- [ ] Verificar tipos y rangos
- [ ] Auditar completitud (campos NULL)

**3C. Patrones y Relaciones**
- [ ] Flujo de datos entre tablas
- [ ] Dependencias de negocio
- [ ] Histórico de cambios (soft deletes)
- [ ] Auditoría trail

**3D. Estadísticas**
- [ ] Tamaño de BD y tablas
- [ ] Distribución de datos
- [ ] Crecimiento proyectado
- [ ] Performance metrics

---

### 📝 Fase 4: Documentación
*Formato: Según requerimiento del usuario*

**Estructura Estándar:**
```
# Investigación de Base de Datos: [Nombre]

## Resumen Ejecutivo
- Tipo de BD: X
- Tablas totales: N
- Registros totales: M
- Última actualización: fecha

## Estructura

### Tablas
#### [tabla_1]
- Descripción: ...
- Registros: N
- Campos: ...

### Relaciones
[Diagrama o descripción]

## Hallazgos
- Problemas encontrados
- Recomendaciones
- Próximos pasos

## Archivos anexos
- ERD.png
- export_datos.json
- audit_report.csv
```

---

### ✅ Fase 5: Validación y Entrega
*Decisión: ¿Información completa y validada?*

**Checklist de Calidad:**
- [ ] Información es completa según scope
- [ ] Documentación es legible y organizada
- [ ] Datos son precisos (validados contra BD)
- [ ] Formato es correcto (MD, JSON, SQL, etc)
- [ ] Sensible: sin exposición de datos sensibles
- [ ] Entregable sin dependencias faltantes

---

## Decisiones Clave por Escenario

| Necesidad | Acción |
|-----------|--------|
| BD completa, sin restricciones | Exportar metadatos + datos (si no sensibles) |
| BD con datos sensibles | Documentar estructura solo, muestrear datos anonimizados |
| Múltiples BDs relacionadas | Mapear relaciones cross-BD |
| BD histórica (legacy) | Reversión de ingeniería del código antiguo |
| BD en producción, no toquemos | Usar documentación existente + estadísticas públicas |
| BD nueva, sin documentación | Generar baseline completo + usar como referencia futura |

---

## Herramientas Recomendadas

- **SQL**: `sqlparse`, `mysql-connector`, `psycopg2`
- **NoSQL**: `pymongo`, `firebase-admin`, `mongodump`
- **Diagramming**: `mermaid`, `PlantUML`, `dbdiagram.io`
- **Scripts**: Python para automatizar extracción
- **Exportación**: `mysqldump`, `pg_dump`, `mongoexport`

---

## Ejemplos de Prompts para Usar Esta Skill

```
/database-tracking Audita mi BD MySQL y documenta todas las tablas y relaciones

/database-tracking Genera un reporte de integridad de datos para PostgreSQL

/database-tracking Analiza mi BD Firebase y crea un ERD

/database-tracking Investiga la estructura de mi API y documenta los datos que maneja

/database-tracking Exporta metadatos de todas mis BDs en formato JSON
```

---

## Notas Finales

- **Confidencialidad**: Manejo seguro de credenciales (nunca en git)
- **Performance**: Grandes BDs → investigación selectiva por secciones
- **Versionamiento**: Guardar reportes históricos para comparación
- **Mantenimiento**: Actualizar documentación regularmente

---

*Skill creada: 11 de marzo de 2026*
