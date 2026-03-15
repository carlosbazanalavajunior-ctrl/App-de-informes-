## Generador de informes y cartas académicas

Esta aplicación es una plataforma web para generar **informes y cartas académicas** apoyada en:

- Una **base de datos académica** (alumnos, asignaturas, calificaciones, indicadores).
- La **API de OpenRouter** para redactar textos de alta calidad.
- Un **frontend** en Next.js y un **backend** en Node.js/TypeScript con arquitectura modular orientada a microservicios.

### Decisión de stack backend

Para el backend se utilizará **NestJS** sobre Node.js/TypeScript porque:

- Encaja muy bien con una arquitectura modular/microservicios (módulos para Auth, Data, Templates, Reports).
- Aporta inyección de dependencias, organización clara en capas y buena escalabilidad.
- Tiene integración madura con ORMs como Prisma para trabajar con PostgreSQL/MySQL.

Consulta el modelo de dominio en `docs/domain-model.md` para ver las entidades principales y sus relaciones.

### Estrategia de base de datos e infraestructura

- **Base de datos recomendada**: PostgreSQL gestionada (por ejemplo **Supabase** o **Railway**).
- Entornos:
  - `development`: base de datos de pruebas y `NODE_ENV=development`.
  - `production`: base de datos separada con credenciales diferentes y `NODE_ENV=production`.
- La conexión se define mediante `DATABASE_URL` (ver `.env.example`).


