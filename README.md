# Accesorios Dory

Catálogo independiente de regalos, basado en React, TypeScript y Vite. Incluye búsqueda, categorías, bolsa, pedidos por WhatsApp y administración de productos e imágenes.

## Desarrollo

Node.js 22.19+: `npm ci`, `npm run dev`. Validar con `npm test` y `npm run build`.

## Conectar la nueva tienda

1. Crear un proyecto Supabase exclusivo para Dory y ejecutar `setup.sql` en su editor SQL. No ejecutar en la base de la tienda anterior.
2. Completar en `.env` las variables de `.env.example`: `DORY_SUPABASE_URL`, `DORY_SUPABASE_SERVICE_ROLE_KEY`, `DORY_ADMIN_USER` y `DORY_ADMIN_PASSWORD`. La clave service-role permanece solo en el servidor. No usar prefijo VITE_. Las variables anteriores sin DORY_ se ignoran.
3. Reiniciar el servidor y abrir `/admin`. El administrador usa las credenciales del servidor; no es un usuario de Supabase Auth.
4. Crear productos con sus fotos, precios y opciones. Para un regalo sin variantes, usar la opción `Única`. Una lista de opciones vacía significa precio y disponibilidad por consultar.
5. Completar WhatsApp (código de país y número, solo dígitos), dirección, horarios y redes en `src/store.config.ts`.
6. Para Vercel, configurar las mismas variables DORY_ en un proyecto nuevo. Conservar las rutas API de `vercel.json`.

El logo entregado está en `public/logo-dory.jpeg`. El catálogo inicial no contiene productos ni datos comerciales de la tienda anterior. Categorías iniciales propuestas: Regalos, Accesorios y Ocasiones especiales. La bolsa y cookie usan identificadores propios de Dory.

WhatsApp y credenciales locales configurados. Autenticación administrativa verificada y bucket de fotos creado en Supabase. Pendiente: ejecutar setup.sql en el nuevo proyecto para crear las tablas y cargar los productos reales. Sitio todavía sin publicar.
