import { config, planes, type PlanId } from "../config";
import { packs, type Pack } from "../data/packs";

export interface LineaPedido {
  /** Clave única de la línea: pack + plan + proteína. */
  clave: string;
  packId: string;
  planId: PlanId;
  cantidad: number;
  proteina: boolean;
}

export type FormaEntrega = "retiro" | "entrega";

const formatoCOP = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export function pesos(valor: number): string {
  return formatoCOP.format(valor).replace(/ /g, " ");
}

export function buscarPack(id: string): Pack {
  const pack = packs.find((p) => p.id === id);
  if (!pack) throw new Error(`Pack desconocido: ${id}`);
  return pack;
}

export function buscarPlan(id: PlanId) {
  const plan = planes.find((p) => p.id === id);
  if (!plan) throw new Error(`Plan desconocido: ${id}`);
  return plan;
}

export function gramosTotales(pack: Pack): number {
  return pack.ingredientes.reduce((suma, i) => suma + i.gramos, 0);
}

/** Packs físicos de una línea: packs del plan × cantidad. */
export function packsDeLinea(linea: LineaPedido): number {
  return buscarPlan(linea.planId).packs * linea.cantidad;
}

/** Precio de una línea. La proteína solo suma si tiene precio en la configuración. */
export function subtotal(linea: LineaPedido): number {
  const pack = buscarPack(linea.packId);
  const unidades = packsDeLinea(linea);
  const extra =
    linea.proteina && config.precioProteina != null ? config.precioProteina : 0;
  return (pack.precio + extra) * unidades;
}

export function total(lineas: LineaPedido[]): number {
  return lineas.reduce((suma, l) => suma + subtotal(l), 0);
}

export function totalPacks(lineas: LineaPedido[]): number {
  return lineas.reduce((suma, l) => suma + packsDeLinea(l), 0);
}

export function claveLinea(
  packId: string,
  planId: PlanId,
  proteina: boolean,
): string {
  return `${packId}|${planId}|${proteina ? "p" : "n"}`;
}

/** Agrega una línea; si ya existe la misma combinación, suma la cantidad. */
export function agregar(
  lineas: LineaPedido[],
  nueva: Omit<LineaPedido, "clave">,
): LineaPedido[] {
  const clave = claveLinea(nueva.packId, nueva.planId, nueva.proteina);
  const existente = lineas.find((l) => l.clave === clave);
  if (existente) {
    return lineas.map((l) =>
      l.clave === clave ? { ...l, cantidad: l.cantidad + nueva.cantidad } : l,
    );
  }
  return [...lineas, { ...nueva, clave }];
}

export function enlaceWhatsApp(mensaje: string): string {
  const numero = config.whatsapp.replace(/\D/g, "");
  const texto = encodeURIComponent(mensaje);
  return numero
    ? `https://wa.me/${numero}?text=${texto}`
    : `https://wa.me/?text=${texto}`;
}

export function textoEntrega(forma: FormaEntrega, puntoId: string): string {
  if (forma === "retiro") {
    const punto =
      config.puntosRetiro.find((p) => p.id === puntoId) ??
      config.puntosRetiro[0];
    return `Retiro en ${punto?.nombre ?? "el gimnasio aliado"} (${config.diaEntrega})`;
  }
  return `Entrega en ${config.conjunto} (${config.diaEntrega})`;
}

export function mensajePedido(datos: {
  lineas: LineaPedido[];
  forma: FormaEntrega;
  puntoId: string;
  nombre: string;
}): string {
  const { lineas, forma, puntoId, nombre } = datos;
  const renglones = lineas.map((l) => {
    const pack = buscarPack(l.packId);
    const plan = buscarPlan(l.planId);
    const unidades = packsDeLinea(l);
    const veces = l.cantidad > 1 ? ` x${l.cantidad}` : "";
    const prote = l.proteina ? ", con proteína" : "";
    return `- ${pack.nombre}: ${plan.nombre}${veces} (${unidades} ${unidades === 1 ? "pack" : "packs"}${prote}) = ${pesos(subtotal(l))}`;
  });
  const conProteina = lineas.some((l) => l.proteina);
  const partes = [
    `Hola, quiero hacer un pedido en ${config.marca}.`,
    "",
    ...renglones,
    "",
    `Total de packs: ${totalPacks(lineas)}`,
    `Total estimado: ${pesos(total(lineas))}`,
  ];
  if (conProteina && config.precioProteina == null) {
    partes.push(
      "La proteína tiene precio por confirmar y no está en el total.",
    );
  }
  partes.push(
    "(Precios de prueba)",
    "",
    textoEntrega(forma, puntoId),
    `Nombre: ${nombre.trim()}`,
  );
  return partes.join("\n");
}

export function mensajeListaEspera(datos: {
  nombre: string;
  telefono: string;
  packFavorito: string;
  forma: FormaEntrega;
}): string {
  const pack = packs.find((p) => p.id === datos.packFavorito);
  return [
    `Hola, quiero estar en la lista de espera de ${config.marca}.`,
    "",
    `Nombre: ${datos.nombre.trim()}`,
    `WhatsApp: ${datos.telefono.trim()}`,
    `Pack favorito: ${pack ? pack.nombre : "Todavía no sé"}`,
    `Prefiero: ${datos.forma === "retiro" ? "retiro en el gimnasio" : "entrega en el conjunto"}`,
  ].join("\n");
}

/* ---------- Contraste (WCAG) para elegir el color del texto sobre cada pack ---------- */

function luminancia(hex: string): number {
  const limpio = hex.replace("#", "");
  const canales = [0, 2, 4].map(
    (i) => parseInt(limpio.slice(i, i + 2), 16) / 255,
  );
  const [r, g, b] = canales.map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(a: string, b: string): number {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Tinta y papel en hex, iguales a --color-ink y --color-paper de tokens.css. */
export const TINTA = "#1a1714";
export const PAPEL = "#f4f1e8";

/** Devuelve la tinta (oscura o clara) con más contraste sobre un color. */
export function tintaSobre(fondo: string): string {
  return contraste(fondo, TINTA) >= contraste(fondo, PAPEL) ? TINTA : PAPEL;
}

/** Mezcla dos colores hex: `peso` es cuánto entra del segundo (0 a 1). */
export function mezclar(a: string, b: string, peso: number): string {
  const n = (h: string) =>
    [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [n(a), n(b)];
  return (
    "#" +
    x
      .map((v, i) => Math.round(v * (1 - peso) + y[i] * peso))
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

/**
 * Fondo de la página para un pack: su color, oscurecido lo justo para que el texto claro
 * pequeño llegue a 4.5:1 (contraste AA), como en el reel. Si el color es muy luminoso
 * (el naranja) y habría que apagarlo demasiado, se queda como está y lleva texto oscuro.
 */
export function fondoLegible(color: string, oscuro: string): string {
  for (let peso = 0; peso <= 0.5; peso += 0.05) {
    const fondo = mezclar(color, oscuro, peso);
    if (contraste(fondo, PAPEL) >= 4.5) return fondo;
  }
  return contraste(color, TINTA) >= 4.5 ? color : oscuro;
}
