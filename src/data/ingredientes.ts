/**
 * Imágenes de cada ingrediente (las que rodean al pack). La clave es el nombre
 * sin tildes, en minúscula ("chia", "pina", "mani" para mantequilla de maní).
 * Pon el archivo en /public/ingredientes/ y su ruta aquí. Si es null, se ve el dibujo.
 * Las imágenes actuales fueron generadas con Gemini (fondo recortado); cámbialas por fotos reales cuando las tengas.
 */
export const imagenesIngredientes: Record<string, string | null> = {
  espinaca: "/ingredientes/espinaca.webp",
  pina: "/ingredientes/pina.webp",
  mango: "/ingredientes/mango.webp",
  pepino: "/ingredientes/pepino.webp",
  limon: "/ingredientes/limon.webp",
  jengibre: "/ingredientes/jengibre.webp",
  chia: "/ingredientes/chia.webp",
  banano: "/ingredientes/banano.webp",
  mora: "/ingredientes/mora.webp",
  fresa: "/ingredientes/fresa.webp",
  avena: "/ingredientes/avena.webp",
  cacao: "/ingredientes/cacao.webp",
  mani: "/ingredientes/mani.webp",
  linaza: "/ingredientes/linaza.webp",
  maracuya: "/ingredientes/maracuya.webp",
  papaya: "/ingredientes/papaya.webp",
  guayaba: "/ingredientes/guayaba.webp",
  remolacha: "/ingredientes/remolacha.webp",
};
