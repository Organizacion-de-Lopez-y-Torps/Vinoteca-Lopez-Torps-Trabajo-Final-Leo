# Vinoteca López & Torps Simple

Trabajo Práctico N.º 2 — tienda de vinos con carrito y pago simulado.

**Integrantes:** Santiago Lopez y Mateo Thorps  
**Materia:** Proyecto y Desarrollo de Software para Plataformas Móviles  
**Docente:** Prof. Leonardo Martínez

Esta versión reducida conserva los requisitos centrales del TP: catálogo de 20 vinos, filtro por categoría, detalle dinámico, carrito compartido, checkout simulado y comprobante. No procesa pagos reales.

## Tecnologías

- App: React Native, Expo y Expo Router.
- API: Python y FastAPI.
- Base local: SQLite, creada con el catálogo inicial automáticamente.
- Base de producción: PostgreSQL en Supabase.

## Ejecutar en local

Desde la raíz del proyecto, preparar el backend:

```bash
python3 -m venv backend/.venv
backend/.venv/bin/python -m pip install -r backend/requirements-dev.txt
backend/.venv/bin/python -m uvicorn backend.main:app --host 0.0.0.0 --port 3001
```

En otra terminal, iniciar Expo:

```bash
cd frontend
npm ci
npm start
```

Presioná `w` para abrir la versión web o escaneá el QR con Expo Go. El backend local crea `backend/data/vinoteca.db` y carga los 20 vinos desde `database/seed.json`.

## Flujo principal

1. `index.jsx` pide `/productos` con `useEffect`, muestra el catálogo en `FlatList` y filtra por categoría.
2. Al tocar un vino se abre `detalle/[id].jsx`, que obtiene el parámetro `id` y consulta el detalle.
3. El contexto comparte el carrito entre catálogo, detalle y checkout.
4. `carrito.jsx` reúne los datos del comprador, los productos y el total, y envía el pedido a `POST /checkout`.
5. El backend valida stock y precio, guarda la orden y devuelve el comprobante. El pago es simulado por transferencia.

## API

- `GET /productos`: catálogo.
- `GET /productos/{id}`: detalle.
- `POST /checkout`: valida y registra una compra de prueba.

## Producción

La configuración de Vercel está en `vercel.json`. Para desplegar, conectar este repositorio con Vercel y cargar `DATABASE_URL` en el entorno Production. Ejecutar `database/supabase.sql` en Supabase para crear las tablas y precargar el catálogo. En la web, la app consume la API del mismo dominio mediante `/api`.
