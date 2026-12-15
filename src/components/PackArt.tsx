import type { CSSProperties, ReactElement } from "react";
import type { Pack } from "../data/packs";
import { config } from "../config";
import { PAPEL } from "../lib/pedido";
import { imagenesIngredientes } from "../data/ingredientes";

/**
 * Ilustración provisional del pack. Cuando el pack tenga `foto`, se muestra la foto
 * en el mismo espacio (data-slot) y esta ilustración desaparece.
 *
 * Todo se dibuja con dos tintas: el color oscuro del pack y el papel.
 */

type Forma = (tinta: string, papel: string) => ReactElement;

// Cada ingrediente es una figura plana de ~60×60 centrada en 0,0.
const formas: Record<string, Forma> = {
  espinaca: (t, p) => (
    <g>
      <path d="M0 -28 C22 -20 26 10 0 28 C-26 10 -22 -20 0 -28Z" fill={t} />
      <path
        d="M0 -20 V24 M0 -4 L10 -12 M0 8 L-10 0"
        stroke={p}
        strokeWidth="2.5"
        fill="none"
      />
    </g>
  ),
  pina: (t, p) => (
    <g>
      <path d="M-24 22 L0 -26 L24 22Z" fill={t} />
      <path
        d="M-12 10 L0 -12 L12 10"
        stroke={p}
        strokeWidth="2.5"
        fill="none"
      />
    </g>
  ),
  mango: (t, p) => (
    <g>
      <rect
        x="-22"
        y="-22"
        width="44"
        height="44"
        fill={t}
        transform="rotate(12)"
      />
      <path
        d="M-10 -8 H10 M-10 4 H10"
        stroke={p}
        strokeWidth="2.5"
        transform="rotate(12)"
      />
    </g>
  ),
  papaya: (t, p) => (
    <g>
      <rect
        x="-20"
        y="-24"
        width="40"
        height="48"
        fill={t}
        transform="rotate(-10)"
      />
      <circle cx="0" cy="0" r="5" fill={p} />
    </g>
  ),
  pepino: (t, p) => (
    <g>
      <circle r="26" fill={t} />
      <circle r="17" fill="none" stroke={p} strokeWidth="2.5" />
      <circle cx="-6" cy="-4" r="2.5" fill={p} />
      <circle cx="6" cy="-4" r="2.5" fill={p} />
      <circle cx="0" cy="7" r="2.5" fill={p} />
    </g>
  ),
  limon: (t, p) => (
    <g>
      <path d="M-26 8 A26 26 0 0 1 26 8Z" fill={t} />
      <path
        d="M0 8 L-14 -12 M0 8 L0 -16 M0 8 L14 -12"
        stroke={p}
        strokeWidth="2.5"
      />
    </g>
  ),
  jengibre: (t, p) => (
    <g>
      <path
        d="M-26 6 C-24 -10 -8 -8 -4 -18 C2 -28 14 -20 10 -8 C22 -10 28 4 18 12 C6 20 -24 22 -26 6Z"
        fill={t}
      />
      <path d="M-12 4 H4" stroke={p} strokeWidth="2.5" />
    </g>
  ),
  chia: (t) => (
    <g fill={t}>
      {[
        [-14, -10],
        [0, -16],
        [14, -8],
        [-8, 4],
        [8, 6],
        [-16, 14],
        [2, 18],
        [16, 16],
      ].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="4.5" ry="3.5" />
      ))}
    </g>
  ),
  linaza: (t) => (
    <g fill={t}>
      {[
        [-12, -12, 30],
        [6, -14, -20],
        [-4, 2, 60],
        [14, 4, 10],
        [-14, 14, -40],
        [6, 18, 20],
      ].map(([x, y, r]) => (
        <ellipse
          key={`${x}${y}`}
          cx={x}
          cy={y}
          rx="7"
          ry="3.5"
          transform={`rotate(${r} ${x} ${y})`}
        />
      ))}
    </g>
  ),
  banano: (t, p) => (
    <g>
      <circle r="25" fill={t} />
      <circle r="8" fill="none" stroke={p} strokeWidth="2.5" />
    </g>
  ),
  mora: (t, p) => (
    <g>
      {[
        [-9, -12],
        [9, -12],
        [-14, 3],
        [0, 0],
        [14, 3],
        [-7, 16],
        [7, 16],
      ].map(([x, y]) => (
        <circle
          key={`${x}${y}`}
          cx={x}
          cy={y}
          r="9"
          fill={t}
          stroke={p}
          strokeWidth="2"
        />
      ))}
    </g>
  ),
  fresa: (t, p) => (
    <g>
      <path
        d="M0 28 C-24 8 -26 -16 -10 -20 C-4 -22 0 -18 0 -18 C0 -18 4 -22 10 -20 C26 -16 24 8 0 28Z"
        fill={t}
      />
      {[
        [-8, -6],
        [8, -6],
        [0, 4],
        [-6, 14],
        [6, 14],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="2.2" fill={p} />
      ))}
    </g>
  ),
  avena: (t) => (
    <g fill={t}>
      <ellipse cx="-10" cy="-8" rx="14" ry="9" transform="rotate(-20 -10 -8)" />
      <ellipse cx="12" cy="2" rx="13" ry="8" transform="rotate(25 12 2)" />
      <ellipse cx="-4" cy="16" rx="12" ry="7" transform="rotate(5 -4 16)" />
    </g>
  ),
  cacao: (t, p) => (
    <g>
      <rect x="-22" y="-22" width="44" height="44" fill={t} />
      <path d="M-22 0 H22 M0 -22 V22" stroke={p} strokeWidth="2.5" />
    </g>
  ),
  mani: (t, p) => (
    <g>
      <path
        d="M-24 4 C-26 -18 4 -26 16 -14 C28 -2 24 22 2 24 C-14 26 -22 18 -24 4Z"
        fill={t}
      />
      <path
        d="M-8 -6 C0 -10 8 -6 10 2"
        stroke={p}
        strokeWidth="2.5"
        fill="none"
      />
    </g>
  ),
  maracuya: (t, p) => (
    <g>
      <circle r="26" fill={t} />
      <circle r="18" fill={p} />
      {[
        [-7, -6],
        [6, -8],
        [0, 2],
        [-8, 8],
        [8, 7],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill={t} />
      ))}
    </g>
  ),
  guayaba: (t, p) => (
    <g>
      <circle r="26" fill={t} />
      <circle
        r="15"
        fill="none"
        stroke={p}
        strokeWidth="2.5"
        strokeDasharray="4 5"
      />
    </g>
  ),
  remolacha: (t, p) => (
    <g>
      <rect
        x="-20"
        y="-20"
        width="40"
        height="40"
        fill={t}
        transform="rotate(30)"
      />
      <circle r="9" fill="none" stroke={p} strokeWidth="2.5" />
    </g>
  ),
};

/** Ruta de un archivo de /public que funciona aunque la web viva en una subcarpeta. */
function rutaPublica(ruta: string): string {
  return import.meta.env.BASE_URL + ruta.replace(/^\//, "");
}

export function claveIngrediente(nombre: string): string {
  const base = nombre.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (base.includes("mani")) return "mani";
  return base.split(" ")[0];
}

/** Posiciones en anillo alrededor del pack, en un viewBox de 400×400, empezando arriba. */
function posiciones(n: number): Array<[number, number]> {
  const salida: Array<[number, number]> = [];
  for (let i = 0; i < n; i++) {
    const angulo = (-90 + (360 / n) * i) * (Math.PI / 180);
    salida.push([200 + Math.cos(angulo) * 158, 200 + Math.sin(angulo) * 150]);
  }
  return salida;
}

export function PackArt({
  pack,
  primero = false,
}: {
  pack: Pack;
  primero?: boolean;
}) {
  const tinta = pack.colorOscuro;
  const papel = PAPEL;
  const lugares = posiciones(pack.ingredientes.length);
  const descripcion = `Pack ${pack.nombre}: ${pack.ingredientes.map((i) => i.nombre.toLowerCase()).join(", ")}.`;

  return (
    <figure
      className="pack-art"
      data-slot={`pack-${pack.id}`}
      data-alt={descripcion}
      role="img"
      aria-label={descripcion}
    >
      {pack.foto ? null : (
        <svg data-keep viewBox="0 0 400 400" aria-hidden="true">
          <g transform="translate(200 215)">
            <g className="bolsa">
              {/* Bolsa congelada: borde sellado arriba, etiqueta en papel. */}
              <path
                d="M-78 -96 L-66 -108 L-54 -96 L-42 -108 L-30 -96 L-18 -108 L-6 -96 L6 -108 L18 -96 L30 -108 L42 -96 L54 -108 L66 -96 L78 -108 L78 104 L-78 104Z"
                fill={papel}
              />
              <rect x="-78" y="-86" width="156" height="8" fill={tinta} />
              <rect x="-62" y="-50" width="124" height="112" fill={tinta} />
              <text
                x="0"
                y="-6"
                textAnchor="middle"
                className="bolsa__seg"
                fill={papel}
              >
                40 s
              </text>
              <text
                x="0"
                y="34"
                textAnchor="middle"
                className="bolsa__marca"
                fill={papel}
              >
                {config.marca}
              </text>
              <rect x="-62" y="76" width="124" height="4" fill={tinta} />
            </g>
          </g>
        </svg>
      )}
      {pack.foto ? (
        <img
          className="pack-art__foto"
          draggable={false}
          loading={primero ? "eager" : "lazy"}
          src={rutaPublica(pack.foto)}
          alt=""
          width={800}
          height={800}
          decoding="async"
        />
      ) : null}
      <ul className="ingredientes" data-keep aria-hidden="true">
        {pack.ingredientes.map((ing, i) => {
          const clave = claveIngrediente(ing.nombre);
          const forma = formas[clave];
          const imagen = imagenesIngredientes[clave];
          const [x, y] = lugares[i];
          // Posición en % del cuadro; el desplazamiento de la animación en unidades del contenedor.
          const estilo = {
            left: `${(x / 400) * 100}%`,
            top: `${(y / 400) * 100}%`,
            "--dx": ((x - 200) / 400) * 100,
            "--dy": ((y - 200) / 400) * 100,
            "--i": i,
          } as CSSProperties;
          return (
            <li key={ing.nombre} className="ingrediente" style={estilo}>
              {imagen ? (
                <img
                  className="ingrediente__img"
                  draggable={false}
                  src={rutaPublica(imagen)}
                  alt=""
                  width={360}
                  height={360}
                  loading={primero ? "eager" : "lazy"}
                  decoding="async"
                />
              ) : (
                <svg className="ingrediente__dibujo" viewBox="-32 -32 64 64">
                  {forma ? forma(tinta, papel) : <circle r="22" fill={tinta} />}
                </svg>
              )}
              <span className="ingrediente__nombre">{ing.nombre}</span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
