import type { Ref } from "react";
import { config, modoActivo, planes, type PlanId } from "../config";
import type { Pack } from "../data/packs";
import { buscarPlan, claveLinea, pesos, subtotal } from "../lib/pedido";

export interface Eleccion {
  planId: PlanId;
  proteina: boolean;
  cantidad: number;
}

interface Props {
  pack: Pack;
  eleccion: Eleccion;
  onElegir: (cambio: Partial<Eleccion>) => void;
  onAgregar: () => void;
  /** El botón principal: mientras no se vea, el teléfono muestra la barra de abajo. */
  refBoton: Ref<HTMLDivElement>;
}

const cortos: Record<PlanId, string> = {
  suelto: "Suelto",
  semana: "Semana",
  mes: "Mes",
};

export const CANTIDAD_MAXIMA = 20;

/**
 * "Arma tu pack": tarjeta translúcida del escenario, como la del reel. La opción elegida
 * se llena con el acento del pack y el total del botón cambia al instante, sin contar.
 */
export function TarjetaPlan({
  pack,
  eleccion,
  onElegir,
  onAgregar,
  refBoton,
}: Props) {
  const modo = modoActivo();
  const { planId, proteina, cantidad } = eleccion;
  const total = subtotal({
    clave: claveLinea(pack.id, planId, proteina),
    packId: pack.id,
    planId,
    proteina,
    cantidad,
  });

  return (
    <section
      className="panel tarjeta"
      id="plan"
      aria-label={`Arma tu pack: ${pack.nombre}`}
    >
      <h2 className="tarjeta__titulo">Arma tu pack</h2>
      <fieldset className="tarjeta__grupo">
        <legend className="tarjeta__rotulo">Plan</legend>
        <div className="pildoras">
          {planes.map((p) => (
            <label key={p.id} className="pildora">
              <input
                type="radio"
                name="plan"
                value={p.id}
                checked={planId === p.id}
                onChange={() => onElegir({ planId: p.id })}
              />
              <span>
                {cortos[p.id]}
                <small>
                  {p.packs} {p.packs === 1 ? "pack" : "packs"}
                </small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="tarjeta__grupo">
        <legend className="tarjeta__rotulo">Extra</legend>
        <label className="extra">
          <input
            type="checkbox"
            checked={proteina}
            onChange={(e) => onElegir({ proteina: e.target.checked })}
          />
          <span className="extra__caja" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12.5 L10 17.5 L19 7" />
            </svg>
          </span>
          <span>Proteína en polvo</span>
          <span className="extra__precio num">
            {config.precioProteina != null
              ? `+${pesos(config.precioProteina)} por pack`
              : "Precio por confirmar"}
          </span>
        </label>
      </fieldset>

      <div className="tarjeta__pedir" ref={refBoton}>
        {modo === "pedido" ? (
          <>
            <div className="paso-a-paso" role="group" aria-label="Cantidad">
              <button
                type="button"
                aria-label="Quitar uno"
                disabled={cantidad <= 1}
                onClick={() => onElegir({ cantidad: cantidad - 1 })}
              >
                −
              </button>
              <span className="num" aria-live="polite">
                {cantidad}
              </span>
              <button
                type="button"
                aria-label="Sumar uno"
                disabled={cantidad >= CANTIDAD_MAXIMA}
                onClick={() => onElegir({ cantidad: cantidad + 1 })}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="tarjeta__boton"
              onClick={onAgregar}
            >
              <span>Agregar</span>
              <span className="num">{pesos(total)}</span>
            </button>
          </>
        ) : (
          <a className="tarjeta__boton" href="#pedido">
            <span>Anotarme</span>
            <span className="num">{pesos(total)}</span>
          </a>
        )}
      </div>
      <p className="tarjeta__pie">
        {buscarPlan(planId).detalle}. Retiro en el gimnasio o entrega en el
        conjunto, {config.diaEntrega}.
      </p>
    </section>
  );
}
