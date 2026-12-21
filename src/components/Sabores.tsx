import type { CSSProperties } from "react";
import { packs, type Pack } from "../data/packs";
import { fondoLegible, gramosTotales, pesos, tintaSobre } from "../lib/pedido";
import { useRevelar } from "../lib/movimiento";
import { rutaPublica } from "../lib/rutas";

interface Props {
  /** Lleva al escenario con ese pack. */
  onVer: (indice: number) => void;
  /** Suma un pack suelto. Sin esto (lista de espera) el botón + lleva al pack. */
  onSumar?: (pack: Pack) => void;
}

/** Los cinco packs en tarjetas de su color, que aparecen al bajar. */
export function Sabores({ onVer, onSumar }: Props) {
  const ref = useRevelar<HTMLElement>();
  return (
    <section
      ref={ref}
      className="band band--paper sabores"
      aria-labelledby="sabores-titulo"
      id="sabores"
    >
      <div className="container">
        <h2 id="sabores-titulo" className="revela">
          Cinco packs.
          <br />
          Cero azúcar añadida.
        </h2>
        <ul className="sabores__lista">
          {packs.map((p, i) => {
            const fondo = fondoLegible(p.color, p.colorOscuro);
            return (
              <li
                key={p.id}
                className="sabor revela"
                style={
                  {
                    "--c": fondo,
                    "--t": tintaSobre(fondo),
                    "--a": p.acento,
                    "--i": i % 3,
                  } as CSSProperties
                }
              >
                <span className="sabor__marca" aria-hidden="true">
                  {p.nombre.split(/[ -]/)[0]}
                </span>
                {p.foto ? (
                  <img
                    src={rutaPublica(p.foto)}
                    alt=""
                    width={600}
                    height={720}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
                <div className="sabor__texto">
                  <p className="sabor__meta num">{gramosTotales(p)} g</p>
                  <h3>
                    <button
                      type="button"
                      className="sabor__ver"
                      onClick={() => onVer(i)}
                    >
                      {p.nombre}
                    </button>
                  </h3>
                  <p className="sabor__frase">{p.frase}</p>
                  <p className="sabor__precio num">{pesos(p.precio)}</p>
                </div>
                <button
                  type="button"
                  className="sabor__mas"
                  aria-label={
                    onSumar
                      ? `Agregar un pack suelto de ${p.nombre}`
                      : `Ver ${p.nombre}`
                  }
                  onClick={() => (onSumar ? onSumar(p) : onVer(i))}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={onSumar ? "M12 5V19M5 12H19" : "M9 5 L16 12 L9 19"} />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
