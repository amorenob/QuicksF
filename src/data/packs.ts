/**
 * Los 5 packs.
 * Las imágenes de /public/packs/ son generadas con Gemini (no son fotos del producto real):
 * cámbialas por fotos reales cuando las tengas. Para cambiar un precio, un ingrediente o un color, edita solo este archivo.
 * Precios en pesos colombianos (COP), de prueba.
 * Nutrición: deja `nutricion` en null hasta tener cifras calculadas; la web mostrará "Por calcular".
 * Foto: cuando tengas la foto real, ponla en /public/packs/ y escribe su ruta en `foto`
 * (por ejemplo '/packs/verde-tropical.jpg'). Mientras sea null se ve la ilustración.
 */

export interface Ingrediente {
  nombre: string;
  gramos: number;
}

export interface Nutricion {
  calorias: number;
  proteinaG: number;
  fibraG: number;
}

export interface Pack {
  id: string;
  nombre: string;
  ingredientes: Ingrediente[];
  precio: number;
  /** Color principal: pinta la página. */
  color: string;
  /** Color oscuro: bloques, barras y la ilustración. */
  colorOscuro: string;
  /** Acento claro: opción elegida, botón de agregar y aro de la miniatura (lleva texto oscuro). */
  acento: string;
  /** Color vivo para fondos oscuros: una letra del nombre en el pie. */
  vivo: string;
  /** Frase corta bajo el nombre (del prototipo aprobado). */
  frase: string;
  nutricion: Nutricion | null;
  foto: string | null;
}

export const packs: Pack[] = [
  {
    id: "verde-tropical",
    nombre: "Verde tropical",
    ingredientes: [
      { nombre: "Espinaca", gramos: 40 },
      { nombre: "Piña", gramos: 120 },
      { nombre: "Mango", gramos: 100 },
      { nombre: "Pepino", gramos: 50 },
      { nombre: "Limón", gramos: 10 },
      { nombre: "Jengibre", gramos: 5 },
      { nombre: "Chía", gramos: 10 },
    ],
    precio: 8500,
    color: "#2f9e44",
    colorOscuro: "#1b5e2a",
    acento: "#d9f24f",
    vivo: "#7fdc5f",
    frase: "Espinaca, piña y mango con un toque de jengibre.",
    nutricion: null,
    foto: "/packs/verde-tropical.webp",
  },
  {
    id: "recuperacion",
    nombre: "Recuperación",
    ingredientes: [
      { nombre: "Banano", gramos: 120 },
      { nombre: "Mora", gramos: 80 },
      { nombre: "Fresa", gramos: 80 },
      { nombre: "Avena", gramos: 30 },
      { nombre: "Chía", gramos: 10 },
    ],
    precio: 8500,
    color: "#c2255c",
    colorOscuro: "#7a1238",
    acento: "#ffc4dd",
    vivo: "#f5548e",
    frase: "Frutos rojos, banano y avena para después de entrenar.",
    nutricion: null,
    foto: "/packs/recuperacion.webp",
  },
  {
    id: "choco-mani",
    nombre: "Choco-maní",
    ingredientes: [
      { nombre: "Banano", gramos: 150 },
      { nombre: "Cacao", gramos: 10 },
      { nombre: "Mantequilla de maní", gramos: 20 },
      { nombre: "Avena", gramos: 40 },
      { nombre: "Linaza", gramos: 10 },
    ],
    precio: 8500,
    color: "#8b5a2b",
    colorOscuro: "#4e3015",
    acento: "#f9b572",
    vivo: "#c98a4e",
    frase: "Banano, cacao y mantequilla de maní, con avena.",
    nutricion: null,
    foto: "/packs/choco-mani.webp",
  },
  {
    id: "tropical",
    nombre: "Tropical",
    ingredientes: [
      { nombre: "Mango", gramos: 110 },
      { nombre: "Piña", gramos: 90 },
      { nombre: "Maracuyá", gramos: 50 },
      { nombre: "Papaya", gramos: 70 },
    ],
    precio: 7500,
    color: "#f08c00",
    colorOscuro: "#9a5800",
    acento: "#fff0bf",
    vivo: "#ffa928",
    frase: "Mango, piña, papaya y maracuyá.",
    nutricion: null,
    foto: "/packs/tropical.webp",
  },
  {
    id: "rojo-antioxidante",
    nombre: "Rojo antioxidante",
    ingredientes: [
      { nombre: "Mora", gramos: 90 },
      { nombre: "Fresa", gramos: 70 },
      { nombre: "Guayaba", gramos: 70 },
      { nombre: "Remolacha", gramos: 40 },
      { nombre: "Banano", gramos: 60 },
    ],
    precio: 8500,
    color: "#d6336c",
    colorOscuro: "#8a1c44",
    acento: "#ffd6a0",
    vivo: "#ff7a6b",
    frase: "Mora, fresa, guayaba y un poco de remolacha.",
    nutricion: null,
    foto: "/packs/rojo-antioxidante.webp",
  },
];

/** Cómo se prepara (igual para todos los packs). */
export const preparacion = {
  liquidoMl: 250,
  segundos: 40,
  pasos: [
    "Vacía el pack congelado en la licuadora.",
    "Agrega 250 ml de leche o agua.",
    "Licúa unos 40 segundos y sirve.",
  ],
};
