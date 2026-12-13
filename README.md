# NutriCoach · Web

Front en React de **NutriCoach**, una plataforma de nutrición y entrenamiento con tres roles: **clientes**, **entrenadores** y **administradores**. Consume la API del repo `nutricoach-api`.

Proyecto del **Obligatorio de Desarrollo Full Stack** (Universidad ORT Uruguay).

## Capturas

| Login | Dashboard del cliente |
|---|---|
| ![Login](docs/screenshots/01-login.jpg) | ![Dashboard del cliente](docs/screenshots/02-dashboard-cliente.png) |

| Nueva receta (búsqueda en USDA e IA) | Mis recetas |
|---|---|
| ![Nueva receta](docs/screenshots/03-nueva-receta.png) | ![Mis recetas](docs/screenshots/04-mis-recetas.png) |

| Rutinas del cliente | Detalle de una rutina |
|---|---|
| ![Mis rutinas](docs/screenshots/05-mis-rutinas.png) | ![Detalle de rutina](docs/screenshots/06-detalle-rutina.png) |

| Clientes del entrenador | Ejercicios (admin) |
|---|---|
| ![Mis clientes](docs/screenshots/07-mis-clientes.png) | ![Ejercicios del admin](docs/screenshots/08-admin-ejercicios.png) |

## Stack

- **React 19 + Vite**
- **Redux Toolkit + react-redux** para el estado global
- **react-router** para el ruteo, con rutas protegidas por rol
- **react-hook-form + Joi** para los formularios y sus validaciones
- **axios**, con una instancia y un interceptor que agrega el token
- **chart.js + react-chartjs-2** para los gráficos
- **react-toastify** para las notificaciones
- CSS propio, sin frameworks de UI

## Funcionalidades

**Todos**
- Login con Google (botón "Continuar con Google"): en el primer ingreso se pide la edad en una pantalla "Completá tu perfil".
- Registro (con repetir contraseña y login automático) y login. Los botones quedan deshabilitados hasta completar los campos y los errores se muestran en la UI.
- La sesión se recupera al recargar la página y se cierra sola si el token vence.

**Cliente**
- Dashboard con gráfico de macros de sus recetas.
- Recetas: listado con filtros y paginación, edición inline y borrado.
- Nueva receta buscando alimentos en la base del USDA, con macros calculados según la cantidad.
- Recetas generadas con IA a partir de un objetivo.
- Informe de uso según el plan (plus: porcentaje sobre 4 recetas manuales; premium: cantidad) y cambio a premium.
- Listado de entrenadores y contratación.
- Sus rutinas asignadas.

**Entrenador**
- Dashboard con gráfico de clientes por plan.
- Mis clientes, creación de rutinas con ejercicios, series y repeticiones, y detalle de cada rutina.
- Perfil con foto y precio.

**Admin**
- ABM de categorías y de ejercicios (con imagen).
- Alta de usuarios con cualquier rol.

## Estructura

```
src/
├── components/   # componentes reutilizables
├── config/       # instancia de axios, errores, constantes
├── features/     # slices de Redux
├── hooks/
├── pages/        # una por ruta
├── store/
├── validators/   # esquemas Joi de los formularios
├── App.jsx       # rutas
└── main.jsx
```

## Correrlo en local

Requisitos: Node 20+.

```bash
npm install
cp .env.example .env   # y completá los valores
npm run dev
```

Queda en `http://localhost:5173`.

### Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL de la API, por ejemplo `http://localhost:3000/v1` |
| `VITE_GOOGLE_CLIENT_ID` | Client ID de OAuth (tipo Web) de Google Cloud. Si queda vacío, el botón de Google no aparece |

Para el login con Google, en Google Cloud Console hay que crear un *OAuth Client ID* de tipo Web y agregar `http://localhost:5173` (y el dominio de producción) en *Authorized JavaScript origins*. El mismo Client ID va como `GOOGLE_CLIENT_ID` en la API.

### Otros scripts

```bash
npm run build     # build de producción en dist/
npm run preview   # sirve el build
npm run lint      # ESLint
```

## Deploy

Está pensado para Vercel. `vercel.json` redirige todas las rutas a `index.html` para que funcione el ruteo del lado del cliente.
