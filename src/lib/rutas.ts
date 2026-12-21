/** Ruta de un archivo de /public que funciona aunque la web viva en una subcarpeta. */
export function rutaPublica(ruta: string): string {
  return import.meta.env.BASE_URL + ruta.replace(/^\//, "");
}
