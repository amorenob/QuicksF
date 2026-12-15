import {
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { packs } from "../data/packs";
import { gramosTotales, pesos } from "../lib/pedido";
import { PackArt } from "./PackArt";

interface Props {
  indice: number;
  onCambiar: (indice: number) => void;
}

/** Pantalla completa: el pack activo, sus ingredientes alrededor y los controles para pasar. */
export function PackStage({ indice, onCambiar }: Props) {
  const pack = packs[indice];
  const total = packs.length;
  const inicio = useRef<{ x: number; y: number } | null>(null);

  const ir = (delta: number) => onCambiar((indice + delta + total) % total);

  const alTeclado = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      ir(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      ir(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      onCambiar(0);
    } else if (e.key === "End") {
      e.preventDefault();
      onCambiar(total - 1);
    }
  };

  const alPresionar = (e: PointerEvent) => {
    inicio.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const alSoltar = (e: PointerEvent) => {
    const punto = inicio.current;
    inicio.current = null;
    if (!punto) return;
    const dx = e.clientX - punto.x;
    const dy = e.clientY - punto.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2)
      ir(dx < 0 ? 1 : -1);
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
        className="stage__art"
        onPointerDown={alPresionar}
        onPointerUp={alSoltar}
        onPointerCancel={() => (inicio.current = null)}
      >
        <div
          key={pack.id}
          className="stage__slide"
          role="group"
          aria-roledescription="pack"
          aria-label={`${indice + 1} de ${total}: ${pack.nombre}`}
        >
          <PackArt pack={pack} />
        </div>
      </div>

      <div className="stage__info container">
        <p className="stage__count num" aria-hidden="true">
          {String(indice + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </p>
        <h2 className="stage__name" aria-live="polite">
          {pack.nombre}
        </h2>
        <p className="stage__frase">{pack.frase}</p>
        <p className="stage__facts">
          <strong className="stage__price num">{pesos(pack.precio)}</strong> el
          pack de {gramosTotales(pack)} g, sin azúcar añadida.
        </p>

        <nav className="stage__nav" aria-label="Cambiar de pack">
          <button
            type="button"
            className="arrow"
            onClick={() => ir(-1)}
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
                  onClick={() => onCambiar(i)}
                  style={{ "--dot": p.color } as CSSProperties}
                />
              </li>
            ))}
          </ol>
          <button
            type="button"
            className="arrow"
            onClick={() => ir(1)}
            aria-label="Pack siguiente"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5 L16 12 L9 19" />
            </svg>
          </button>
        </nav>
      </div>
    </section>
  );
}
