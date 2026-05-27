# To Do List — Tareas y Metas Personales

Aplicación web full stack para registrar, consultar y eliminar **tareas** y **metas personales**, con fecha límite y persistencia en base de datos. El frontend consume un API REST mediante **Redux Toolkit**, y el proyecto puede ejecutarse en local o con **Docker**.

---

## Tabla de contenidos

- [Descripción general](#descripción-general)
- [Arquitectura](#arquitectura)
- [Stack tecnológico](#stack-tecnológico)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Flujo de la aplicación](#flujo-de-la-aplicación)
- [API REST](#api-rest)
- [Requisitos previos](#requisitos-previos)
- [Instalación y ejecución en local](#instalación-y-ejecución-en-local)
- [Ejecución con Docker](#ejecución-con-docker)
- [Variables de entorno](#variables-de-entorno)
- [Scripts disponibles](#scripts-disponibles)

---

## Descripción general

El sistema permite al usuario:

- Crear **metas** con título, descripción y fecha objetivo.
- Crear **tareas** con título, descripción y fecha límite.
- Consultar el listado de metas o tareas desde la base de datos.
- Eliminar registros desde la interfaz.
- Alternar entre las vistas **Tareas** y **Metas** desde el menú principal.

Los datos se almacenan en **MongoDB** y el frontend se comunica con el backend a través de peticiones HTTP autenticadas con API Key.

---

## Arquitectura

```mermaid
flowchart LR
  subgraph Cliente
    UI[React + Bootstrap]
    Redux[Redux Toolkit]
    API[api.ts]
  end

  subgraph Servidor
    Express[Express API]
    Mongo[(MongoDB)]
  end

  UI --> Redux
  Redux --> API
  API -->|HTTP + API Key| Express
  Express --> Mongo
```

En **desarrollo**, Vite redirige las peticiones al backend mediante proxy.  
En **Docker**, Nginx sirve el frontend y actúa como proxy hacia el servicio backend.

| Capa        | Responsabilidad                                      |
|-------------|------------------------------------------------------|
| Frontend    | Interfaz, estado global y consumo del API            |
| Backend     | Validación, autenticación y operaciones CRUD         |
| MongoDB     | Persistencia de tareas y metas                       |

---

## Stack tecnológico

### Frontend
- React 19 + TypeScript
- Vite
- Redux Toolkit + React Redux
- Bootstrap 5 + React Bootstrap
- Sass

### Backend
- Node.js + Express 5
- Mongoose (MongoDB)
- Autenticación por API Key

### Infraestructura
- Docker + Docker Compose
- Nginx (producción en contenedor)
- MongoDB 7

---

## Estructura del proyecto

```
todo-list-class-one/
├── backend/                 # API REST (Express + Mongoose)
│   ├── src/
│   │   ├── config/          # Conexión a MongoDB
│   │   ├── middleware/      # Autenticación por API Key
│   │   ├── models/          # Esquemas Task y Goal
│   │   └── routes/          # Endpoints del API
│   └── Dockerfile
├── src/
│   ├── components/          # UI: Menu, Form, Item, etc.
│   ├── services/            # Cliente HTTP (api.ts)
│   ├── store/               # Redux: slices, store y hooks
│   └── types/               # Tipos TypeScript compartidos
├── docker-compose.yml       # Orquestación de servicios
├── Dockerfile               # Build del frontend
├── nginx.conf               # Proxy del API en producción
└── vite.config.ts           # Proxy del API en desarrollo
```

---

## Flujo de la aplicación

### 1. Carga inicial
Al abrir la app, Redux dispara `fetchGoals` y `fetchTasks`. El servicio `api.ts` consulta el backend y actualiza el estado global.

### 2. Crear meta o tarea
El formulario envía los datos al slice correspondiente (`createGoal` o `createTask`). El thunk:
1. Llama al endpoint del backend.
2. Actualiza el estado mediante los reducers `addGoal` o `addTask`.

### 3. Eliminar registro
Al presionar **Eliminar**, se ejecuta `deleteGoal` o `deleteTask`. Tras confirmar la eliminación en el backend, el reducer `removeGoal` o `removeTask` actualiza la lista en memoria.

### Redux

| Slice        | Reducers principales     | Thunks principales              |
|--------------|--------------------------|---------------------------------|
| `goalsSlice` | `addGoal`, `removeGoal`  | `fetchGoals`, `createGoal`, `deleteGoal` |
| `tasksSlice` | `addTask`, `removeTask`  | `fetchTasks`, `createTask`, `deleteTask` |

Las acciones de **agregar** y **eliminar metas** se resuelven en los reducers, tal como exige la actividad académica.

---

## API REST

Todas las rutas requieren el header:

```
Authorization: my-api-key
```

| Método | Endpoint      | Descripción              | Body de ejemplo |
|--------|---------------|--------------------------|-----------------|
| GET    | `/getGoals`   | Listar metas             | —               |
| POST   | `/addGoal`    | Crear meta               | `{ "title", "description", "targetDate" }` |
| DELETE | `/removeGoal` | Eliminar meta            | `{ "id" }`      |
| GET    | `/getTasks`   | Listar tareas            | —               |
| POST   | `/addTask`    | Crear tarea              | `{ "title", "description", "dueDate" }` |
| DELETE | `/removeTask` | Eliminar tarea           | `{ "id" }`      |

---

## Requisitos previos

- Node.js 20+
- npm
- MongoDB (local o vía Docker)
- Docker Desktop (opcional, para ejecución containerizada)

---

## Instalación y ejecución en local

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

El backend quedará disponible en `http://localhost:3000`.

### 2. Frontend

En otra terminal, desde la raíz del proyecto:

```bash
cp .env.example .env
npm install
npm run dev
```

El frontend quedará disponible en `http://localhost:5173`.

> En desarrollo, Vite redirige automáticamente las peticiones al backend en el puerto 3000, por lo que `VITE_API_URL` puede dejarse vacío.

---

## Ejecución con Docker

Levanta frontend, backend y MongoDB con un solo comando:

```bash
docker compose up --build
```

| Servicio  | URL / Puerto              |
|-----------|---------------------------|
| Frontend  | http://localhost:8080     |
| Backend   | http://localhost:3000     |
| MongoDB   | localhost:27017           |

Para detener los contenedores:

```bash
docker compose down
```

---

## Variables de entorno

### Frontend (`.env`)

| Variable        | Descripción                          | Valor por defecto |
|-----------------|--------------------------------------|-------------------|
| `VITE_API_URL`  | URL base del API                     | vacío (usa proxy) |
| `VITE_API_KEY`  | Clave enviada en el header Authorization | `my-api-key`  |

### Backend (`backend/.env`)

| Variable       | Descripción              | Ejemplo |
|----------------|--------------------------|---------|
| `PORT`         | Puerto del servidor      | `3000`  |
| `API_KEY`      | Clave de autenticación   | `my-api-key` |
| `MONGODB_URI`  | Cadena de conexión MongoDB | `mongodb://localhost:27017/todo_list_db` |

---

## Scripts disponibles

### Frontend

| Comando         | Descripción                        |
|-----------------|------------------------------------|
| `npm run dev`   | Servidor de desarrollo con Vite    |
| `npm run build` | Compilación para producción        |
| `npm run preview` | Vista previa del build           |
| `npm run lint`  | Análisis estático con ESLint       |

### Backend

| Comando         | Descripción                        |
|-----------------|------------------------------------|
| `npm run dev`   | Inicia el servidor Express         |
| `npm start`     | Inicia el servidor en producción   |

---

## Repositorio

Proyecto académico — **Semana 6**: integración backend + frontend con Redux y Docker.
