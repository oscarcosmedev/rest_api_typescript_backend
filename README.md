# REST API - Node.js + TypeScript + Express

API REST completa para gestión de productos construida con Node.js, TypeScript, Express y PostgreSQL.

## 🚀 Tecnologías

- **Node.js** - Runtime de JavaScript
- **TypeScript** - Superset tipado de JavaScript
- **Express.js** v5 - Framework web
- **Sequelize** - ORM para PostgreSQL
- **PostgreSQL** - Base de datos relacional
- **express-validator** - Validación de datos
- **Jest** + **Supertest** - Testing

## 📋 Requisitos Previos

- Node.js >= 18.x
- PostgreSQL
- npm o yarn

## 🔧 Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de base de datos
```

## ⚙️ Configuración

Crear un archivo `.env` en la raíz del proyecto:

```env
DATABASE_URL=postgresql://usuario:contraseña@host:puerto/nombre_base_datos
PORT=4000
```

## 🏃‍♂️ Ejecución

### Modo Desarrollo
```bash
npm run dev
```

El servidor se ejecutará en `http://localhost:4000`

## 🧪 Testing

```bash
# Ejecutar todos los tests
npm test

# Modo watch (desarrollo)
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage
```

## 📡 API Endpoints

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/products` | Obtener todos los productos |
| `GET` | `/api/products/:id` | Obtener producto por ID |
| `POST` | `/api/products` | Crear nuevo producto |
| `PUT` | `/api/products/:id` | Actualizar producto completo |
| `PATCH` | `/api/products/:id` | Actualizar disponibilidad |
| `DELETE` | `/api/products/:id` | Eliminar producto |

### Ejemplos de Uso

#### Obtener todos los productos
```bash
GET /api/products
```

**Respuesta:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Producto 1",
      "price": 100.50,
      "availability": true
    }
  ]
}
```

#### Crear un producto
```bash
POST /api/products
Content-Type: application/json

{
  "name": "Nuevo Producto",
  "price": 150.00
}
```

**Respuesta:**
```json
{
  "data": {
    "id": 2,
    "name": "Nuevo Producto",
    "price": 150.00,
    "availability": true
  }
}
```

#### Actualizar un producto
```bash
PUT /api/products/1
Content-Type: application/json

{
  "name": "Producto Actualizado",
  "price": 200.00,
  "availability": false
}
```

#### Actualizar disponibilidad
```bash
PATCH /api/products/1
```

#### Eliminar un producto
```bash
DELETE /api/products/1
```

## 📊 Modelo de Datos

### Product

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | Integer | ID único (auto-generado) |
| `name` | String(100) | Nombre del producto |
| `price` | Float(6,2) | Precio del producto |
| `availability` | Boolean | Disponibilidad (default: true) |
| `createdAt` | Timestamp | Fecha de creación |
| `updatedAt` | Timestamp | Fecha de actualización |

## ✅ Validaciones

### POST /api/products
- `name`: Requerido, mínimo 3 caracteres
- `price`: Requerido, numérico, mayor a 0

### PUT /api/products/:id
- `id`: Debe ser un número entero
- `name`: Requerido
- `price`: Requerido, numérico, mayor a 0
- `availability`: Booleano

### PATCH /api/products/:id
- `id`: Debe ser un número entero

### DELETE /api/products/:id
- `id`: Debe ser un número entero

## 📁 Estructura del Proyecto

```
src/
├── config/
│   └── db.ts              # Configuración de Sequelize
├── handlers/
│   └── products.ts        # Controladores CRUD
├── middleware/
│   └── index.ts           # Middleware de validación
├── models/
│   └── Products.model.ts  # Modelo de Producto
├── __tests__/
│   ├── setup.ts           # Configuración de tests
│   └── server.test.ts     # Tests de API
├── index.ts               # Punto de entrada
├── router.ts              # Definición de rutas
└── server.ts              # Configuración del servidor
```

## 🧪 Cobertura de Tests

- ✅ 19 tests pasando
- ✅ Cobertura de todos los endpoints
- ✅ Validación de errores
- ✅ Tests independientes y aislados

## 👨‍💻 Autor

Oscar Cosme

## 📄 Licencia

ISC
