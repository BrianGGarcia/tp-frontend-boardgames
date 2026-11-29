# TP Frontend Boardgames

Frontend del trabajo final del curso Full Stack de UTN.

La aplicación permite gestionar una colección personal de juegos de mesa. Cada usuario puede registrarse, iniciar sesión y administrar su propia colección de forma independiente.

## Funcionalidades

- Registro de usuarios.
- Inicio y cierre de sesión.
- Rutas protegidas mediante autenticación.
- Listado de juegos de mesa.
- Crear nuevos juegos.
- Editar juegos existentes.
- Eliminar juegos.
- Marcar y desmarcar como favoritos los juegos de la colección.
- Separar juegos entre colección y wishlist.
- Navegar entre Mis juegos, Favoritos y Wishlist.
- Buscar juegos por título.
- Filtrar juegos por categoría.
- Ordenar por título, duración y cantidad de jugadores.
- Imágenes automáticas según la categoría cuando no se proporciona una URL.
- Diseño responsive para escritorio, tablet y celular.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- React Router
- CSS
- Fetch API

## Estructura principal

```text
src/
├── assets/
├── components/
│   ├── Header.tsx
│   ├── ProtectedRoute.tsx
│   └── PublicRoute.tsx
├── interfaces/
│   ├── game.interface.ts
│   └── user.interface.ts
├── pages/
│   ├── GameFormPage.tsx
│   ├── GamesPage.tsx
│   ├── LoginPage.tsx
│   └── RegisterPage.tsx
├── services/
│   ├── auth.service.ts
│   └── game.service.ts
├── styles/
│   └── App.css
├── App.tsx
└── main.tsx
```

## Instalación

Clonar el repositorio e instalar las dependencias:

```bash
npm install
```

Iniciar el proyecto en modo desarrollo:

```bash
npm run dev
```

La aplicación se ejecutará por defecto en:

```text
http://localhost:5173
```

## Backend

Este frontend consume una API REST desarrollada con Node.js, Express, TypeScript, MongoDB y JWT.

Para utilizar todas las funcionalidades, el backend debe estar ejecutándose y conectado a una base de datos MongoDB.

## Autenticación

Al iniciar sesión correctamente, la API devuelve un token JWT.

El frontend guarda el token en `localStorage` y lo utiliza para acceder a las rutas protegidas y realizar las operaciones relacionadas con los juegos del usuario autenticado.

Cada usuario solamente puede acceder a los juegos que pertenecen a su propia cuenta.

## Imágenes de los juegos

El usuario puede ingresar una URL personalizada para la portada del juego.

Si no se proporciona una imagen, la aplicación utiliza automáticamente una ilustración según la categoría seleccionada.

Las categorías disponibles incluyen:

- Abstracto
- Aventura
- Cartas
- Construcción de mazos
- Cooperativo
- Deducción
- Estrategia
- Familiar
- Gestión
- Party

Para cualquier otra categoría se utiliza una imagen genérica.

## Build de producción

Para generar la versión de producción:

```bash
npm run build
```

Los archivos generados se guardan en la carpeta:

```text
dist/
```

## Deploy

- [Frontend en Vercel](https://tp-frontend-boardgames.vercel.app/)
- [Backend en Render](https://tp-api-boardgames.onrender.com/)

## Autor

Brian Garcia