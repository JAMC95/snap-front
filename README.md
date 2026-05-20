# Snap Front

Frontend para el acortador de URLs **Snap**, construido sobre la API REST documentada en `http://localhost:3000/docs`.

---

## Stack

| Capa | Tecnología | Por qué |
|---|---|---|
| Build | Vite + TypeScript | Dev server rápido, type-checking estricto |
| UI | React 18 + Tailwind CSS | Componente tree tipado, estilos por utilidades |
| Routing | React Router v6 | Rutas anidadas, rutas protegidas declarativas |
| Server state | TanStack Query v5 | Caché, loading/error states, invalidaciones automáticas |
| Client state | Zustand (persist) | Token JWT persistido en localStorage sin boilerplate |
| HTTP | Axios | Interceptors para inyectar el JWT y redirigir en 401 |
| Validación | Zod | Schemas en runtime + tipos TypeScript inferidos del spec OpenAPI |
| Gráficos | Recharts | BarChart de clics diarios en el Dashboard |
| Tests | Vitest + Testing Library + MSW | Tests de integración que interceptan la red real, sin mocks de módulos |

---

## Requisitos previos

- Node.js **18+**
- La API backend corriendo en `http://localhost:3000` (carpeta `../snap`)

---

## Arrancar en desarrollo

```bash
# 1. Entrar en el directorio
cd snap-front

# 2. Copiar variables de entorno
cp .env.example .env

# 3. Instalar dependencias
npm install

# 4. Arrancar el servidor de desarrollo
npm run dev
```

La app queda disponible en **http://localhost:5173**.

El proxy de Vite redirige `/api/*` → `http://localhost:3000/*`, por lo que no hay problema de CORS en desarrollo.

---

## Variables de entorno

| Variable | Valor por defecto | Descripción |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:3000` | URL base de la API |

---

## Scripts disponibles

```bash
npm run dev           # Servidor de desarrollo con HMR
npm run build         # Compilación de producción (tsc + vite build)
npm run preview       # Previsualizar el build de producción
npm run test          # Ejecutar tests en modo watch
npm run test:ui       # Interfaz visual de Vitest
npm run test:coverage # Informe de cobertura (lcov + texto)
npm run type-check    # Verificar tipos sin compilar
npm run lint          # ESLint sobre src/
```

---

## Arquitectura

### Estructura de carpetas

```
src/
├── api/               # Capa HTTP — un módulo por recurso de la API
│   ├── client.ts      # Instancia Axios con interceptors JWT y manejo de 401
│   ├── auth.api.ts    # POST /auth/login, POST /auth/register
│   ├── urls.api.ts    # GET/POST /urls, DELETE /urls/:code
│   └── analytics.api.ts  # GET /urls/dashboard, GET /urls/:code/stats
│
├── types/             # Schemas Zod inferidos 1:1 del spec OpenAPI 3.0
│   ├── auth.types.ts
│   ├── url.types.ts
│   ├── analytics.types.ts
│   └── api.types.ts
│
├── store/
│   └── auth.store.ts  # Zustand: token + isAuthenticated, persiste en localStorage
│
├── hooks/             # Custom hooks — única interfaz que consumen los componentes
│   ├── useAuth.ts     # useLogin, useRegister, useLogout
│   ├── useUrls.ts     # useUrls, useCreateUrl, useDeleteUrl
│   ├── useAnalytics.ts  # useDashboard (staleTime: 0), useUrlStats (staleTime: 0)
│   └── useToast.ts    # useToast + useToastStore (Zustand)
│
├── features/          # Componentes organizados por dominio
│   ├── auth/          # LoginForm, RegisterForm
│   ├── urls/          # UrlList, UrlCard, CreateUrlForm
│   ├── analytics/     # Dashboard (con BarChart), UrlStats
│   └── NotFound.tsx   # Página 404 con enlace contextual (dashboard/login)
│
├── components/        # UI genérica sin lógica de negocio
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── Spinner.tsx
│   │   ├── Toast.tsx        # ToastContainer — esquina inferior derecha, 3 s
│   │   ├── Dialog.tsx       # Modal accesible: focus trap, Escape, aria-modal
│   │   └── TopLoadingBar.tsx  # Barra índigo fija en la parte superior (useIsFetching)
│   ├── layout/
│   │   ├── AppLayout.tsx    # Outlet + Navbar + ToastContainer + TopLoadingBar
│   │   └── Navbar.tsx
│   ├── ProtectedRoute.tsx   # Redirige a /login si no hay token
│   ├── PublicRoute.tsx      # Redirige a /dashboard si ya está autenticado
│   └── ErrorBoundary.tsx    # Captura errores de render inesperados
│
├── router/
│   └── index.tsx      # createBrowserRouter — PublicRoute, ProtectedRoute, ruta *
│
├── lib/
│   ├── queryClient.ts # QueryClient global: staleTime 5 min para URLs, retry policy
│   ├── formErrors.ts  # Convierte ZodError en Record<field, message>
│   └── constants.ts   # API_BASE_URL, QUERY_STALE_TIME
│
└── test/
    ├── setup.ts        # Arranca/resetea/cierra MSW antes y después de cada test
    ├── utils.tsx       # render() con QueryClient + MemoryRouter ya configurados
    └── mocks/
        ├── handlers.ts # MSW handlers que replican todos los endpoints del spec
        └── server.ts   # setupServer de MSW para entorno Node/Vitest
```

### Flujo de datos

```
Componente
  └── Hook (useUrls, useDashboard…)
        └── TanStack Query (caché, loading, error)
              └── api/*.api.ts (función pura async)
                    └── Axios client (inyecta JWT, intercepta 401)
                          └── API backend
```

Los componentes **nunca** importan `axios` ni `apiClient` directamente. La única dependencia externa visible desde un componente es el hook.

### Autenticación

1. El usuario hace login/register → la API devuelve un JWT.
2. El hook `useLogin`/`useRegister` llama a `setToken()` en el store Zustand.
3. Zustand persiste el token en `localStorage` mediante el middleware `persist`.
4. El interceptor de request de Axios lee el token de `localStorage` en cada petición.
5. Si la API devuelve `401`, el interceptor de response limpia el token y redirige a `/login`.
6. `ProtectedRoute` comprueba `isAuthenticated`; si es `false`, redirige a `/login` preservando la ruta de origen en el state.
7. `PublicRoute` comprueba `isAuthenticated`; si es `true`, redirige a `/dashboard` (evita acceder a `/login` o `/register` con sesión activa).

### Estrategia de caché

| Query | staleTime | Motivo |
|---|---|---|
| `['urls', 'list']` | 5 min (global) | Solo cambia cuando el propio usuario crea o elimina una URL |
| `['analytics', 'dashboard', days]` | 0 | Los clics los generan visitas externas; se refetchea en cada montaje |
| `['analytics', 'stats', code]` | 0 | Igual que el dashboard |

Las mutaciones `useCreateUrl` y `useDeleteUrl` invalidan **tanto** `['urls']` como `['analytics']` para mantener ambas vistas sincronizadas tras cualquier cambio.

### Validación de formularios

Los formularios usan **Zod antes de llamar a la API**. El schema se parsea con `.safeParse()` sobre los datos del `FormData`, los errores de campo se muestran en el `Input` correspondiente y solo se lanza la mutación si el parse es exitoso. Esto evita roundtrips innecesarios al servidor.

### Query keys

Cada módulo de hooks exporta un objeto `*QueryKeys` con funciones puras que devuelven arrays tipados:

```ts
urlsQueryKeys.list()              // ['urls', 'list']
analyticsQueryKeys.dashboard(30)  // ['analytics', 'dashboard', 30]
analyticsQueryKeys.urlStats('x')  // ['analytics', 'stats', 'x']
```

Esto permite invalidaciones precisas sin strings mágicos.

---

## Rutas

| Ruta | Componente | Acceso |
|---|---|---|
| `/login` | `LoginForm` | Solo sin sesión (`PublicRoute`) |
| `/register` | `RegisterForm` | Solo sin sesión (`PublicRoute`) |
| `/` | `Dashboard` | Protegida |
| `/dashboard` | `Dashboard` | Protegida |
| `/urls` | `UrlList` | Protegida |
| `/urls/:code/stats` | `UrlStats` | Protegida |
| `*` | `NotFound` | Pública |

---

## Tests

Los tests usan **MSW** para interceptar peticiones HTTP a nivel de red, sin mockear módulos ni Axios. Cada test parte del estado limpio del servidor MSW, que se resetea en `afterEach`.

```bash
# Todos los tests
npm run test

# Con cobertura
npm run test:coverage
```

Para sobrescribir un handler en un test concreto:

```ts
import { server } from '@/test/mocks/server';
import { http, HttpResponse } from 'msw';

server.use(
  http.get('http://localhost:3000/urls', () =>
    HttpResponse.json([], { status: 200 })
  )
);
```

El helper `render()` de `src/test/utils.tsx` envuelve automáticamente cualquier componente con `QueryClientProvider` y `MemoryRouter`, por lo que no hace falta repetir ese boilerplate en cada test.
