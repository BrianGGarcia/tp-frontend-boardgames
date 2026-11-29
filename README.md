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
├── constants/
│   └── categories.ts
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
├── index.css
└── main.tsx
```

## Instalación

Clonar el repositorio e instalar las dependencias:

```bash
git clone https://github.com/BrianGGarcia/tp-frontend-boardgames.git
cd tp-frontend-boardgames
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

Este frontend consume la API REST del repositorio [tp-api-boardgames](https://github.com/BrianGGarcia/tp-api-boardgames), desarrollada con Node.js, Express, TypeScript, MongoDB y JWT.

Por defecto, el frontend utiliza la API desplegada en Render:

```text
https://tp-api-boardgames.onrender.com
```

Para usar la API en local, cambiar la constante `API_URL` en `src/services/auth.service.ts` y `src/services/game.service.ts` por:

```text
http://localhost:3000
```

La API desplegada en Render puede tardar unos segundos en responder la primera petición si estuvo inactiva.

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

Además, se puede elegir la opción **Otro** para escribir una categoría personalizada. Estas categorías utilizan una imagen genérica.

En el listado, el filtro **Categoría: Otro** muestra todos los juegos con categorías personalizadas.

## Build de producción

Para revisar el código con ESLint:

```bash
npm run lint
```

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