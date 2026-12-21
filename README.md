# Batido listo (nombre provisional)

Web de packs congelados para batidos fit en Barranquilla. Es una página estática: no tiene servidor ni pagos en línea, y todo termina en un mensaje de WhatsApp.

Hecha con Vite, React 19, TypeScript y Astryx (el sistema de diseño de Meta, con StyleX).

## Cómo correrla

Necesitas Node 20 o más nuevo.

```bash
npm install
npm run dev       # abre http://localhost:5173
npm run build     # genera la versión para publicar en dist/
npm run preview   # sirve dist/ en http://localhost:4173 para revisarla
```

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Nombre de marca, número de WhatsApp, modo, puntos de retiro, conjunto, día de entrega, precio de la proteína | `src/config.ts` |
| Planes (suelto, 5 a la semana, 20 al mes) | `src/config.ts`, lista `planes` |
| Packs: nombre, ingredientes en gramos, precio, colores, nutrición, foto | `src/data/packs.ts` |
| Pasos de preparación | `src/data/packs.ts`, `preparacion` |
| Texto de privacidad y pie | `src/components/Pie.tsx` |

### Cambiar precios o packs

Abre `src/data/packs.ts`. Cada pack tiene `precio` (en pesos, sin puntos: `8500`), `ingredientes` con sus gramos, `color` (pinta la página), `colorOscuro` (bloques, barras e ilustración), `acento` (opción elegida y botones; lleva texto oscuro encima) y `vivo` (una letra del nombre en el pie). Para agregar un pack, copia uno completo, cámbiale el `id` y los datos. La web lo muestra sola.

El precio de cada plan se calcula así: precio del pack × packs del plan × cantidad. No hay descuentos. Si algún día quieres un precio especial por plan, se agrega en `src/lib/pedido.ts`, en `subtotal`.

### Nutrición

Mientras `nutricion` sea `null`, la web muestra "Por calcular". Cuando tengas las cifras reales:

```ts
nutricion: {calorias: /* kcal */, proteinaG: /* gramos */, fibraG: /* gramos */},
```

### Fotos

Hoy cada pack usa una imagen generada con Gemini (`public/packs/*.webp`, 800 × 800). No son fotos del producto real: cámbialas por fotos reales antes de vender.


Pon la foto en `public/packs/` (por ejemplo `public/packs/verde-tropical.jpg`, cuadrada, de unos 800 × 800 px) y en el pack escribe `foto: '/packs/verde-tropical.jpg'`. La foto reemplaza la ilustración en el mismo espacio.

### Proteína en polvo

`precioProteina: null` muestra "precio por confirmar" y no la suma al total. Cuando tengas el precio, escribe el valor por pack, por ejemplo `precioProteina: 2000`, y ya se suma.

### Número de WhatsApp

En `src/config.ts`, `whatsapp: '573001234567'` (57 + el número, solo dígitos). Si lo dejas vacío, WhatsApp se abre con el mensaje listo y la persona elige a quién mandarlo.

## Cambiar de modo

En `src/config.ts`:

- `modo: 'lista-espera'`: mientras no haya permiso sanitario. Muestra los planes con precios y un formulario corto (nombre, WhatsApp, pack favorito, retiro o entrega) que abre WhatsApp con el mensaje escrito.
- `modo: 'pedido'`: el cliente elige plan, cantidad y proteína, agrega packs, ve el resumen con el total estimado, elige retiro o entrega, escribe su nombre y toca "Pedir por WhatsApp".

Para probar el otro modo sin tocar el archivo, con `npm run dev` abre `http://localhost:5173/?modo=pedido`. Ese atajo solo funciona en desarrollo; en el sitio publicado manda lo que diga `config.ts`.

## Publicarla

`npm run build` deja todo en `dist/`. Cualquiera de estos sirve, y todos tienen plan gratuito:

- **Vercel**: importa el repositorio en vercel.com. Detecta Vite solo. Comando de build `npm run build`, carpeta `dist`.
- **Netlify**: "Add new site" → importa el repositorio. Build `npm run build`, carpeta `dist`.
- **Cloudflare Pages**: "Create a project" → conecta el repositorio. Preset "Vite" (build `npm run build`, salida `dist`).

Cada vez que subas un cambio a la rama principal, el sitio se vuelve a publicar.

## Movimiento

El cambio de pack sigue un solo reloj de 1,3 s, medido cuadro a cuadro en el reel de referencia. Los tiempos están juntos y explicados en `src/styles/app.css`, bloque "Un solo reloj para el cambio de pack". La cuenta del precio está en `src/components/Texto.tsx`, y el anillo del toque y la lupa del cursor en `src/components/Toques.tsx`.

## Accesibilidad y rendimiento

- Se pasa de pack con deslizar, con las flechas en pantalla, con los puntos y con el teclado (flechas izquierda y derecha, Inicio y Fin cuando el foco está en el carrusel).
- Con "reducir movimiento" activado en el teléfono o el computador, no hay animaciones.
- El fondo de cada pack se oscurece lo justo para que el texto claro se lea (contraste 4.5:1). El naranja de Tropical se queda como está y lleva texto oscuro.
- El carrusel carga primero (unos 75 KB comprimidos). Los formularios de Astryx cargan después, aparte.

## Herramientas de diseño usadas

- **Hallmark**: dirección visual (tema "Overprint", impresión a dos tintas) y auditoría (`sloplint`).
- **Astryx**: botones, selector de plan, campos, interruptor de proteína, selector de retiro o entrega. Tema propio en `src/themes/batido/` (se reconstruye con `npx astryx theme build src/themes/batido/batidoTheme.ts`).
- **Unslop**: revisión de la primera versión.
- **Hairline**: instalado, pero no se usó (ver la nota de entrega).
