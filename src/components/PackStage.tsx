import {
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { packs } from "../data/packs";
import { gramosTotales, pesos } from "../lib/pedido";
import { PackArt } from "./PackArt";

interface Props {
  indice: number;
  onCambiar: (indice: number) => void;
}

const sinMovimiento = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Carrusel a pantalla completa, como el prototipo: una fila que se desliza con el dedo
 * (scroll-snap nativo), flechas, puntos y teclado. El pack activo entra girando y sus
 * ingredientes salen del centro; los demás esperan escondidos.
 */
export function PackStage({ indice, onCambiar }: Props) {
  const total = packs.length;
  const rail = useRef<HTMLDivElement>(null);
  const actual = useRef(indice);
  // Mientras el carrusel va hacia un pack elegido con flechas o puntos, se ignoran los de paso.
  const destino = useRef<number | null>(null);
  useEffect(() => {
    actual.current = indice;
  }, [indice]);

  useEffect(() => {
    const fila = rail.current;
    if (!fila) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting || e.intersectionRatio < 0.6) continue;
          const k = Number((e.target as HTMLElement).dataset.k);
          if (destino.current !== null) {
            if (k !== destino.current) continue;
            destino.current = null;
          }
          if (k !== actual.current) onCambiar(k);
        }
      },
      { root: fila, threshold: [0.6] },
    );
    for (const s of Array.from(fila.children)) observador.observe(s);
    return () => observador.disconnect();
  }, [onCambiar]);

  const irA = (k: number) => {
    const fila = rail.current;
    const meta = (k + total) % total;
    destino.current = meta;
    onCambiar(meta);
    fila?.scrollTo({
      left: meta * fila.clientWidth,
      behavior: sinMovimiento() ? "auto" : "smooth",
    });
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
        ref={rail}
        tabIndex={0}
        aria-label="Sabores, desliza para cambiar"
      >
        {packs.map((p, k) => (
          <section
            key={p.id}
            data-k={k}
            className={k === indice ? "slide on" : "slide"}
            role="group"
            aria-roledescription="pack"
            aria-label={`${k + 1} de ${total}: ${p.nombre}`}
            aria-hidden={k === indice ? undefined : true}
          >
            <PackArt pack={p} primero={k === 0} />
            <div className="slide__info">
              <p className="stage__count num">
                {String(k + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </p>
              <h2 className="stage__name">{p.nombre}</h2>
              <p className="stage__frase">{p.frase}</p>
              <ul className="stage__tags" aria-label="Ingredientes">
                {p.ingredientes.map((ing) => (
                  <li key={ing.nombre}>{ing.nombre}</li>
                ))}
              </ul>
            </div>
            <div className="slide__precio">
              <p className="stage__facts">
                <strong className="stage__price num">{pesos(p.precio)}</strong>
                <span>el pack de {gramosTotales(p)} g, sin azúcar añadida</span>
              </p>
              <a className="stage__cta" href="#plan">
                Elegir plan
              </a>
            </div>
          </section>
        ))}
      </div>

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
