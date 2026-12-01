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

El logo entregado está en `public/logo-dory.jpeg`. El catálogo contiene 22 productos: 11 en Arreglos para ella, 3 en Detalles para él y 8 en Lazos. Las imágenes originales están alojadas en Supabase Storage y los precios y la disponibilidad quedan por consultar. Se conservan las categorías iniciales Regalos, Accesorios y Ocasiones especiales. La bolsa y cookie usan identificadores propios de Dory.

WhatsApp y credenciales locales configurados. Tablas y almacenamiento de Supabase operativos; productos e imágenes verificados. El catálogo público consulta la base de datos y usa public/catalog.json como respaldo. Los cambios de productos se administran desde /admin.

## Compartir una categoría

En el catálogo general, selecciona una categoría y pulsa **Compartir categoría**. Puedes copiar su enlace, abrir WhatsApp o usar las opciones de compartir del dispositivo. El enlace tiene el formato `/?categoria=ID` y usa el dominio desde el que se comparte.

Al abrirlo, el cliente ve inicialmente solo esa categoría, con búsqueda y bolsa propias. El logo siempre lleva a la página principal. Las opciones **Volver al inicio** y **Ver otras categorías**, encima de los productos y en el pie de página, permiten salir voluntariamente de esa vista y explorar el catálogo general. Los enlaces conservan el ID aunque cambie el nombre de la categoría. Una categoría inexistente muestra un aviso sin abrir el catálogo general. Esta es una vista pública por categoría, no un control de acceso al catálogo principal.
