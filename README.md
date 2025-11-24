# EcoStock - Sistema de Gestión de Inventario y Ventas

## 📱 Sobre el Proyecto

EcoStock es una aplicación móvil multiplataforma diseñada para pequeñas y medianas empresas que necesitan gestionar su inventario y ventas de manera eficiente. Con una interfaz moderna e intuitiva, EcoStock te permite controlar tu negocio desde cualquier lugar.

### ✨ Características Principales

#### Core Features

- 🔐 **Autenticación Segura** - Login/Registro con verificación por email
- 📊 **Dashboard Inteligente** - Métricas y gráficos en tiempo real
- 📦 **Gestión de Inventario** - Control total de productos y stock por local
- 🛒 **Punto de Venta** - Registro rápido de ventas con caja registradora
- 📱 **Scanner de Códigos** - Búsqueda rápida con código de barras
- 🌙 **Modo Oscuro** - Cuida tus ojos en cualquier momento

#### Multi-Tenant & Multi-Local

- 🏢 **Multi-Tenant con Sharding** - Arquitectura escalable para múltiples negocios
- 🏪 **Multi-Sucursal** - Gestión de múltiples locales (tienda, almacén)
- 🔄 **Transferencias entre Locales** - Movimiento de inventario entre sucursales
- 👥 **Multi-usuario** - Gestión de empleados con roles por local
- 🔐 **Roles y Permisos Granulares** - Control de acceso por local

#### Módulos Financieros

- 💰 **Caja Registradora** - Apertura, cierre y cuadre de caja por local
- 💸 **Gestión de Gastos** - Gastos generales y por local
- 📊 **Balance Financiero** - Ingresos, gastos y utilidad/pérdida
- 📈 **Reportes Financieros** - Comparación entre períodos

#### Módulos Avanzados

- 📦 **Gestión de Compras** - Control de compras y proveedores
- 📋 **IPV** - Inventario Físico Valorizado (conteo y ajuste de stock)
- 📉 **Análisis de Rotación** - Identificación de productos de baja rotación
- 📊 **Reportes y Analíticas** - Información valiosa para decisiones de negocio
- ⚖️ **Unidades de Medida** - Configurables (kg, litro, unidad, caja, etc.)

---

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+ ([Descargar](https://nodejs.org/))
- npm o yarn
- Expo CLI: `npm install -g expo-cli`
- NestJS CLI: `npm install -g @nestjs/cli`
- PostgreSQL 14+
- Redis (opcional, para cache)

### Instalación

#### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/ecostock.git
cd ecostock
```

#### 2. Configurar Frontend

```bash
# Instalar dependencias
npm install

# Crear archivo de variables de entorno
cp .env.example .env

# Editar .env con tus configuraciones
# EXPO_PUBLIC_API_URL=http://localhost:3000/api

# Iniciar el proyecto
npm start
```

#### 3. Configurar Backend

```bash
cd backend

# Instalar dependencias
npm install

# Crear archivo de variables de entorno
cp .env.example .env

# Editar .env con tus configuraciones
# DATABASE_URL="postgresql://user:password@localhost:5432/ecostock"
# JWT_SECRET="tu-secret-key"
# JWT_REFRESH_SECRET="tu-refresh-secret"

# Setup Drizzle
npm run db:generate

# Ejecutar migraciones
npm run db:migrate

# Seed de datos iniciales
npm run db:seed

# Iniciar servidor
npm run start:dev
```

#### 4. Abrir la App

```bash
# En el directorio raíz
npm start

# Opciones:
# - Presiona 'a' para Android
# - Presiona 'i' para iOS
# - Escanea QR con Expo Go (Android/iOS)
```

---

## 🏢 Arquitectura Multi-Tenant

EcoStock implementa una arquitectura multi-tenant con sharding horizontal para máxima escalabilidad:

### Conceptos Clave

**🔹 Multi-Tenant:**

- Cada negocio (empresa) es un **tenant** independiente
- Aislamiento total de datos entre tenants
- Todas las tablas incluyen `tenant_id` para Row Level Security

**🔹 Sharding:**

- Múltiples bases de datos PostgreSQL (shards)
- Distribución de tenants entre shards
- Escalabilidad horizontal según demanda
- Gestión automática de conexiones por shard

### Flujo de Datos

```
Usuario → Business (tenant_id) → Shard correspondiente → Datos filtrados por tenant_id
```

### Beneficios

- ✅ **Escalabilidad:** Agregar shards según crecimiento
- ✅ **Performance:** Queries optimizadas con índices en tenant_id
- ✅ **Seguridad:** Datos completamente aislados
- ✅ **Mantenimiento:** Actualizaciones sin downtime

---

## 🛠️ Stack Tecnológico

### Frontend

- **Framework:** React Native + Expo
- **Lenguaje:** TypeScript
- **Navegación:** Expo Router
- **State:** Zustand
- **Forms:** React Hook Form + Zod
- **Charts:** Victory Native
- **HTTP:** Axios + React Query

### Backend

- **Framework:** NestJS 10+
- **Runtime:** Node.js 18+
- **Arquitectura:** Multi-Tenant con Sharding horizontal
- **Database:** PostgreSQL 14+ (con múltiples shards)
- **ORM:** Drizzle ORM + Drizzle Kit
- **Cache:** Redis (por tenant)
- **Auth:** Better Auth
- **Validation:** class-validator + class-transformer
- **Testing:** Jest (integrado)
- **Docs:** Swagger / OpenAPI
- **Jobs:** BullMQ (análisis, reportes programados)
- **Storage:** AWS S3 / Cloudinary

### DevOps

- **CI/CD:** GitHub Actions
- **Hosting:** AWS / Render
- **Monitoring:** Sentry
- **Database:** Supabase / AWS RDS

---

## 📅 Roadmap

### ✅ Fase 1 - Fundamentos (Semanas 1-4)

- [ ] Setup del proyecto (Frontend + Backend)
- [ ] Arquitectura Multi-Tenant con Sharding
- [ ] Sistema de autenticación con Better Auth
- [ ] Base de datos con Drizzle ORM y PostgreSQL

### 🏗️ Fase 2 - Base Multi-Local (Semanas 5-6)

- [ ] Gestión de locales/sucursales (tienda, almacén)
- [ ] Gestión de empleados y roles básicos
- [ ] Selector de local global
- [ ] Asignación de empleados a locales
- [ ] Base de datos multi-tenant completa

### 📊 Fase 3 - Módulos Core (Semanas 7-14)

- [ ] Dashboard con métricas por local
- [ ] CRUD de productos con inventario por local
- [ ] Registro de ventas por local
- [ ] Gestión de categorías y unidades de medida
- [ ] Scanner de códigos de barras
- [ ] Reportes avanzados con gráficos

### 📦 Fase 4 - Compras y Transferencias (Semanas 15-18)

- [ ] Gestión de compras y proveedores
- [ ] Transferencias entre locales
- [ ] Actualización automática de inventario
- [ ] Historial completo de movimientos
- [ ] Configuración avanzada

### 💰 Fase 5 - Módulos Financieros (Semanas 19-22)

- [ ] Caja registradora (apertura/cierre/cuadre)
- [ ] Gestión de gastos (generales y por local)
- [ ] Balance financiero automatizado
- [ ] IPV - Inventario Físico Valorizado
- [ ] Reportes financieros y comparación de períodos

### 📈 Fase 6 - Analytics Avanzado (Semana 23)

- [ ] Análisis de rotación de productos
- [ ] Identificación de productos de baja rotación
- [ ] Alertas automáticas
- [ ] Recomendaciones inteligentes
- [ ] Dashboard de KPIs

### 🚀 Fase 7 - Testing y Deploy (Semanas 24-25)

- [ ] Testing E2E completo
- [ ] Optimización de performance
- [ ] Deploy en producción
- [ ] Configuración de CI/CD
- [ ] Monitoreo y analytics

### 🔮 Fase 8 - Post-Launch

- [ ] Modo offline con sincronización
- [ ] Facturación electrónica
- [ ] Notificaciones push
- [ ] App para tablet
- [ ] Dashboard administrativo web

---

## 🧪 Testing

### Frontend

```bash
# Tests unitarios
npm test

# Tests E2E con Detox
npm run test:e2e

# Coverage
npm run test:coverage
```

### Backend

```bash
cd backend

# Tests unitarios
npm run test

# Tests E2E
npm run test:e2e

# Coverage
npm run test:cov
```

---

## 📦 Build & Deploy

### Frontend (App Stores)

```bash
# Build Android
eas build --platform android

# Build iOS
eas build --platform ios

# Submit a stores
eas submit --platform all
```

### Backend (Producción)

```bash
cd backend

# Build
npm run build

# Start production
npm run start:prod

# O con PM2
pm2 start dist/main.js --name ecostock-api

# O con Docker
docker build -t ecostock-api .
docker run -p 3000:3000 ecostock-api
```

### Git Workflow

```bash
# Crear branch para feature
git checkout -b feature/nombre-feature

# Commits con Conventional Commits
git commit -m "feat: add product scanner"
git commit -m "fix: resolve login issue"

# Push y crear PR
git push origin feature/nombre-feature
```

### Conventional Commits

- `feat:` Nueva característica
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Formato, sin cambio de código
- `refactor:` Refactorización
- `test:` Agregar tests
- `chore:` Mantenimiento

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.
