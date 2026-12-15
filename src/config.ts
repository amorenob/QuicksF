/**
 * Configuración del negocio. Todo lo que cambia sin tocar componentes vive aquí.
 * Los packs, ingredientes y precios están en src/data/packs.ts.
 */

export type Modo = "lista-espera" | "pedido";

export interface PuntoRetiro {
  id: string;
  nombre: string;
}

export const config = {
  /** Nombre de marca provisional. Cámbialo aquí y se actualiza en toda la web. */
  marca: "Batido listo",

  /**
   * Número de WhatsApp del negocio con indicativo de país, solo dígitos.
   * Ejemplo: '573001234567'. Si queda vacío, el enlace abre WhatsApp
   * para que la persona elija a quién enviar el mensaje.
   */
  whatsapp: "",

  /**
   * 'lista-espera': solo recoge interesados (mientras sale el permiso sanitario).
   * 'pedido': arma el pedido completo y lo envía por WhatsApp.
   */
  modo: "lista-espera" as Modo,

  /** Lugares donde se puede recoger el pedido. */
  puntosRetiro: [
    { id: "gimnasio", nombre: "Gimnasio aliado" },
  ] as PuntoRetiro[],

  /** Nombre del conjunto donde se hace la entrega. */
  conjunto: "Conjunto residencial aliado",

  /** Día fijo de entrega y retiro. */
  diaEntrega: "día por confirmar",

  /** Precio de la proteína en polvo por pack. null = "precio por confirmar" (no suma al total). */
  precioProteina: null as number | null,
};

/** Planes de compra. `packs` es cuántos packs incluye una unidad del plan. */
export const planes = [
  { id: "suelto", nombre: "Pack suelto", packs: 1, detalle: "Para probar" },
  {
    id: "semana",
    nombre: "5 a la semana",
    packs: 5,
    detalle: "Uno por día de entreno",
  },
  { id: "mes", nombre: "20 al mes", packs: 20, detalle: "Cuatro semanas de 5" },
] as const;

export type PlanId = (typeof planes)[number]["id"];

/**
 * Modo en uso. Mientras desarrollas (npm run dev) puedes probar el otro modo
 * sin tocar este archivo agregando ?modo=pedido o ?modo=lista-espera a la dirección.
 * En el sitio publicado manda siempre `config.modo`.
 */
export function modoActivo(): Modo {
  // Vista previa: VITE_MODO=pedido npm run build arma el sitio en ese modo sin tocar este archivo.
  const deEntorno = import.meta.env.VITE_MODO;
  if (deEntorno === "pedido" || deEntorno === "lista-espera") return deEntorno;
  if (import.meta.env.DEV && typeof window !== "undefined") {
    const pedido = new URLSearchParams(window.location.search).get("modo");
    if (pedido === "pedido" || pedido === "lista-espera") return pedido;
  }
  return config.modo;
}
