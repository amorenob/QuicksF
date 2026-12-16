import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { packs } from "../data/packs";
import { gramosTotales, pesos } from "../lib/pedido";
import { PackArt } from "./PackArt";

interface Props {
  indice: number;
  onCambiar: (indice: number) => void;
  /** La tarjeta del plan: queda fija mientras cambian los packs, como en el reel. */
  panel?: ReactNode;
}

/**
 * Escenario a pantalla completa, como el reel: los packs no se desplazan de lado, se
 * reemplazan en el mismo lugar. Los textos de la izquierda se desvanecen sin moverse,
 * el nombre gigante corre hacia la izquierda y el pack nuevo llega desde la derecha.
 * Se cambia con el dedo (deslizar), flechas, miniaturas y teclado.
 */
export function PackStage({ indice, onCambiar, panel }: Props) {
  const total = packs.length;
  // El pack que acaba de salir, para animar su salida hacia la izquierda.
  const [saliente, setSaliente] = useState<number | null>(null);
  const reloj = useRef<number | undefined>(undefined);
  const toque = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => () => window.clearTimeout(reloj.current), []);

  const irA = (k: number) => {
    const meta = (k + total) % total;
    if (meta === indice) return;
    setSaliente(indice);
    window.clearTimeout(reloj.current);
    reloj.current = window.setTimeout(() => setSaliente(null), 700);
    onCambiar(meta);
  };

  const alTocar = (e: PointerEvent<HTMLDivElement>) => {
    toque.current = { x: e.clientX, y: e.clientY };
  };
  const alSoltar = (e: PointerEvent<HTMLDivElement>) => {
    const inicio = toque.current;
    toque.current = null;
    if (!inicio) return;
    const dx = e.clientX - inicio.x;
    const dy = e.clientY - inicio.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      irA(dx < 0 ? indice + 1 : indice - 1);
    }
  };

  const alTeclado = (e: KeyboardEvent) => {
    const teclas: Record<string, number> = {
      ArrowRight: indice + 1,
      ArrowLeft: indice - 1,
      Home: 0,
      End: total - 1,
    };
    if (e.key in teclas) {
      e.preventDefault();
      irA(teclas[e.key]);
    }
  };

  return (
    <section
      className="stage"
      aria-roledescription="carrusel"
      aria-label="Los packs"
      onKeyDown={alTeclado}
    >
      <header className="stage__top container">
        <h1 className="stage__claim">Tu batido fit en 40 segundos</h1>
      </header>

      <div
        className="rail"
        tabIndex={0}
        aria-label="Sabores, desliza para cambiar"
        onPointerDown={alTocar}
        onPointerUp={alSoltar}
        onPointerCancel={() => (toque.current = null)}
      >
        {packs.map((p, k) => (
          <section
            key={p.id}
            data-k={k}
            className={
              k === indice
                ? "slide on"
                : k === saliente
                  ? "slide sale"
                  : "slide"
            }
            role="group"
            aria-roledescription="pack"
            aria-label={`${k + 1} de ${total}: ${p.nombre}`}
            aria-hidden={k === indice ? undefined : true}
          >
            <PackArt pack={p} primero={k === 0} />
            <div className="slide__info">
              <p className="stage__meta num">
                <span>
                  {String(k + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <span className="stage__linea" aria-hidden="true" />
                <span>
                  {gramosTotales(p)} g · {pesos(p.precio)}
                </span>
              </p>
              <h2 className="stage__name">{p.nombre}</h2>
              <p className="stage__frase">{p.frase}</p>
              <ul className="stage__tags" aria-label="Ingredientes">
                {p.ingredientes.map((ing) => (
                  <li key={ing.nombre}>{ing.nombre}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {panel}

      <p className="visually-hidden" aria-live="polite">
        {packs[indice].nombre}
      </p>

      <nav className="stage__nav container" aria-label="Cambiar de pack">
        <button
          type="button"
          className="arrow"
          onClick={() => irA(indice - 1)}
          aria-label="Pack anterior"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </button>
        <ol className="dots">
          {packs.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                className="dot"
                aria-label={`Ver ${p.nombre}`}
                aria-current={i === indice ? "true" : undefined}
                onClick={() => irA(i)}
                style={{ "--dot": p.color } as CSSProperties}
              >
                {p.foto ? (
                  <img
                    src={import.meta.env.BASE_URL + p.foto.replace(/^\//, "")}
                    alt=""
                    width={36}
                    height={44}
                    loading="lazy"
                  />
                ) : null}
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="arrow"
          onClick={() => irA(indice + 1)}
          aria-label="Pack siguiente"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5 L16 12 L9 19" />
          </svg>
        </button>
      </nav>
    </section>
  );
}
