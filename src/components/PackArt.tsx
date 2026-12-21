import type { CSSProperties, ReactElement } from "react";
import type { Pack } from "../data/packs";
import { config } from "../config";
import { PAPEL } from "../lib/pedido";
import { rutaPublica } from "../lib/rutas";
import { imagenesIngredientes } from "../data/ingredientes";

/**
 * Escena del pack, inspirada en el reel: nombre gigante detrás, el pack al centro y sus
 * ingredientes flotando alrededor. Si el pack no tiene `foto`, se dibuja una bolsa.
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

export function claveIngrediente(nombre: string): string {
  const base = nombre.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (base.includes("mani")) return "mani";
  return base.split(" ")[0];
}

/**
 * Lugares de los ingredientes, en % del ancho (x, t) y del alto (y) de la escena.
 * Van a los lados del pack y uno arriba, con aire alrededor; ninguno debajo.
 * r = giro; delante = si pasa por encima de la flecha.
 */
const lugares: Array<{ x: number; y: number; t: number; r: number }> = [
  { x: 11, y: 24, t: 17, r: -12 },
  { x: 89, y: 22, t: 16, r: 14 },
  { x: 90, y: 53, t: 18, r: 8 },
  { x: 10, y: 55, t: 18, r: -6 },
  { x: 88, y: 81, t: 15, r: 18 },
  { x: 12, y: 82, t: 15, r: -18 },
  { x: 50, y: 5, t: 11, r: 0 },
];

/** Proporción de la escena (ancho / alto) y medidas del pack dentro de ella. */
const ANCHO = 110;
const ALTO = 100;
const PACK_MEDIO_ANCHO = 24;
const PACK_MEDIO_ALTO = 29;

/** Flecha curva del pack al ingrediente, en unidades del viewBox (110 × 100). */
function flecha(x: number, y: number, t: number, i: number): string {
  const cx = ANCHO / 2;
  const cy = ALTO / 2;
  const tx = (x / 100) * ANCHO;
  const ty = y;
  const dx = tx - cx;
  const dy = ty - cy;
  const largo = Math.hypot(dx, dy);
  const ux = dx / largo;
  const uy = dy / largo;
  const borde = Math.min(
    dx === 0 ? Infinity : PACK_MEDIO_ANCHO / Math.abs(dx),
    dy === 0 ? Infinity : PACK_MEDIO_ALTO / Math.abs(dy),
  );
  const x1 = cx + dx * borde + ux * 2;
  const y1 = cy + dy * borde + uy * 2;
  const radio = ((t / 100) * ANCHO) / 2;
  const x2 = tx - ux * (radio * 0.8 + 2.5);
  const y2 = ty - uy * (radio * 0.8 + 2.5);
  const tramo = Math.hypot(x2 - x1, y2 - y1);
  const signo = i % 2 === 0 ? 1 : -1;
  const qx = (x1 + x2) / 2 - uy * tramo * 0.35 * signo;
  const qy = (y1 + y2) / 2 + ux * tramo * 0.35 * signo;
  const f = (n: number) => n.toFixed(1);
  return `M${f(x1)} ${f(y1)} Q${f(qx)} ${f(qy)} ${f(x2)} ${f(y2)}`;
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
  const descripcion = `Pack ${pack.nombre}: ${pack.ingredientes.map((i) => i.nombre.toLowerCase()).join(", ")}.`;
  const carga = primero ? "eager" : "lazy";
  // Las letras suben una tras otra; en nombres largos el paso es más corto.
  const palabras = pack.nombre.split(" ");
  const paso = Math.min(65, 420 / pack.nombre.length);
  let puesto = 0;

  return (
    <figure
      className="escena"
      data-pack={pack.id}
      data-alt={descripcion}
      role="img"
      aria-label={descripcion}
    >
      {/* El nombre gigante detrás del pack, como en el reel. */}
      <span
        className="escena__marca"
        aria-hidden="true"
        style={{ "--paso": `${paso.toFixed(0)}ms` } as CSSProperties}
      >
        {palabras.map((palabra, k) => (
          <span key={palabra}>
            {k > 0 ? " " : null}
            <span className="gigante">
              {[...palabra].map((letra) => (
                <span
                  key={puesto}
                  className="gigante__l"
                  style={{ "--i": puesto++ } as CSSProperties}
                >
                  {letra}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
      {/* Flechas blancas curvas del pack a cada ingrediente. */}
      <svg
        className="escena__flechas"
        viewBox={`0 0 ${ANCHO} ${ALTO}`}
        aria-hidden="true"
      >
        <defs>
          <marker
            id={`punta-${pack.id}`}
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path
              d="M1 1 L7 5 L1 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>
        {pack.ingredientes.slice(0, lugares.length).map((ing, i) => {
          const l = lugares[i];
          return (
            <path
              key={ing.nombre}
              d={flecha(l.x, l.y, l.t, i)}
              pathLength={1}
              markerEnd={`url(#punta-${pack.id})`}
              style={{ "--i": i } as CSSProperties}
            />
          );
        })}
      </svg>
      {pack.ingredientes.slice(0, lugares.length).map((ing, i) => {
        const clave = claveIngrediente(ing.nombre);
        const imagen = imagenesIngredientes[clave];
        const forma = formas[clave];
        const l = lugares[i];
        const estilo = {
          left: `${l.x}%`,
          top: `${l.y}%`,
          width: `${l.t}%`,
          "--r": `${l.r}deg`,
          "--dx": `${(50 - l.x) * 0.9}cqi`,
          "--dy": `${((50 - l.y) * 0.9 * ALTO) / ANCHO}cqi`,
          "--i": i,
        } as CSSProperties;
        return (
          <span
            key={ing.nombre}
            className="flota"
            style={estilo}
            aria-hidden="true"
          >
            {imagen ? (
              <img
                draggable={false}
                src={rutaPublica(imagen)}
                alt=""
                width={360}
                height={360}
                loading={carga}
                decoding="async"
              />
            ) : (
              <svg viewBox="-32 -32 64 64">
                {forma ? forma(tinta, papel) : <circle r="22" fill={tinta} />}
              </svg>
            )}
          </span>
        );
      })}
      {pack.foto ? (
        <img
          className="escena__pack"
          draggable={false}
          loading={carga}
          src={rutaPublica(pack.foto)}
          alt=""
          width={600}
          height={720}
          decoding="async"
        />
      ) : (
        <svg
          className="escena__pack"
          data-keep
          viewBox="-90 -120 180 236"
          aria-hidden="true"
        >
          <g className="bolsa">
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
          </g>
        </svg>
      )}
    </figure>
  );
}
