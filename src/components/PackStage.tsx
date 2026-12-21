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
import { gramosTotales } from "../lib/pedido";
import { rutaPublica } from "../lib/rutas";
import { PackArt } from "./PackArt";
import { Palabras, PrecioQueCuenta } from "./Texto";

interface Props {
  indice: number;
  onCambiar: (indice: number) => void;
  /** La tarjeta del plan: queda fija mientras cambian los packs, como en el reel. */
  panel?: ReactNode;
}

const dos = (n: number) => String(n).padStart(2, "0");

/**
 * Escenario a pantalla completa, como el reel. Los packs están todos en el mismo sitio y
 * se reemplazan en un solo reloj de 1,3 s: sale lo viejo, cambia el color, entra lo nuevo
 * (los tiempos están en app.css). Se cambia con el dedo, flechas, miniaturas y teclado.
 */
export function PackStage({ indice, onCambiar, panel }: Props) {
  const total = packs.length;
  const escenario = useRef<HTMLElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const reloj = useRef<number | undefined>(undefined);
  // El pack que sale y el último que se vio (de su precio parte la cuenta del nuevo).
  const [saliente, setSaliente] = useState<number | null>(null);
  const [previo, setPrevio] = useState(indice);
  const [visto, setVisto] = useState(indice);

  if (visto !== indice) {
    setPrevio(visto);
    setSaliente(visto);
    setVisto(indice);
  }

  useEffect(() => {
    if (saliente === null) return;
    reloj.current = window.setTimeout(() => setSaliente(null), 700);
    return () => window.clearTimeout(reloj.current);
  }, [saliente, indice]);

  const irA = (k: number, sentido?: 1 | -1) => {
    const meta = (k + total) % total;
    if (meta === indice) return;
    const lado = sentido ?? (meta > indice ? 1 : -1);
    // El pack nuevo espera del lado por el que va a entrar antes de que empiece el cambio.
    if (escenario.current) {
      escenario.current.style.setProperty("--lado", String(lado));
      void escenario.current.offsetWidth;
    }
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
      const sentido = dx < 0 ? 1 : -1;
      irA(indice + sentido, sentido);
    }
  };

  const alTeclado = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") irA(indice + 1, 1);
    else if (e.key === "ArrowLeft") irA(indice - 1, -1);
    else if (e.key === "Home") irA(0);
    else if (e.key === "End") irA(total - 1);
    else return;
    e.preventDefault();
  };

  return (
    <section
      ref={escenario}
      className="stage"
      id="packs"
      aria-roledescription="carrusel"
      aria-label="Los packs"
    >
      <header className="stage__top container">
        <h1 className="stage__claim">Tu batido fit en 40 segundos</h1>
      </header>

      <div
        className="rail"
        role="group"
        tabIndex={0}
        aria-label="Sabores, desliza para cambiar"
        onKeyDown={alTeclado}
        onPointerDown={alTocar}
        onPointerUp={alSoltar}
        onPointerCancel={() => (toque.current = null)}
      >
        {packs.map((p, k) => (
          <section
            key={p.id}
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
                <span className="corte">
                  <span className="sube" style={{ "--l": 0 } as CSSProperties}>
                    {dos(k + 1)}
                    <span className="stage__linea" aria-hidden="true" />
                    {gramosTotales(p)} g por pack
                  </span>
                </span>
              </p>
              <h2 className="stage__name">
                <Palabras texto={p.nombre} linea={1} />
              </h2>
              <p className="stage__frase">
                <Palabras texto={p.frase} linea={2} />
              </p>
              <ul className="stage__tags" aria-label="Ingredientes">
                {p.ingredientes.map((ing, i) => (
                  <li key={ing.nombre} className="corte">
                    <span
                      className="sube tag"
                      style={{ "--l": 3, "--w": i } as CSSProperties}
                    >
                      {ing.nombre}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="stage__precio num">
                <span className="corte">
                  <span className="sube" style={{ "--l": 4 } as CSSProperties}>
                    <small>Pack suelto</small>
                    <PrecioQueCuenta
                      valor={p.precio}
                      desde={packs[previo].precio}
                      activo={k === indice}
                    />
                  </span>
                </span>
              </p>
            </div>
          </section>
        ))}

        <nav className="stage__nav" aria-label="Cambiar de pack">
          <div className="tira">
            <button
              type="button"
              className="arrow"
              onClick={() => irA(indice - 1, -1)}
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
                    data-lente={p.nombre}
                    aria-label={`Ver ${p.nombre}`}
                    aria-current={i === indice ? "true" : undefined}
                    onClick={() => irA(i)}
                    style={{ "--dot": p.color } as CSSProperties}
                  >
                    {p.foto ? (
                      <img
                        src={rutaPublica(p.foto)}
                        alt=""
                        width={36}
                        height={44}
                        draggable={false}
                      />
                    ) : null}
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              className="arrow"
              onClick={() => irA(indice + 1, 1)}
              aria-label="Pack siguiente"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5 L16 12 L9 19" />
              </svg>
            </button>
          </div>
          <p className="avance num" aria-hidden="true">
            {dos(indice + 1)}
            <span
              className="avance__barra"
              style={{ "--v": (indice + 1) / total } as CSSProperties}
            />
            {dos(total)}
            <span>Desliza para explorar</span>
          </p>
        </nav>
      </div>

      {panel}

      <p className="visually-hidden" aria-live="polite">
        {packs[indice].nombre}
      </p>
    </section>
  );
}
