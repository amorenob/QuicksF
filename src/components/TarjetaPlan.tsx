import { useState } from "react";
import { config, modoActivo, planes, type PlanId } from "../config";
import type { Pack } from "../data/packs";
import {
  buscarPack,
  buscarPlan,
  pesos,
  total,
  type LineaPedido,
} from "../lib/pedido";

interface Props {
  pack: Pack;
  lineas: LineaPedido[];
  onAgregar: (planId: PlanId, cantidad: number, proteina: boolean) => void;
}

const cortos: Record<PlanId, string> = {
  suelto: "Suelto",
  semana: "5 / semana",
  mes: "20 / mes",
};

/**
 * Tarjeta translúcida del escenario, como la del reel: plan y proteína en píldoras,
 * precio grande y el botón. En modo lista de espera el botón lleva al formulario.
 * Encima aparece "Tu pedido" en cuanto hay algo agregado.
 */
export function TarjetaPlan({ pack, lineas, onAgregar }: Props) {
  const modo = modoActivo();
  const [planId, setPlanId] = useState<PlanId>("semana");
  const [proteina, setProteina] = useState(false);
  const [aviso, setAviso] = useState("");
  const plan = buscarPlan(planId);
  const precio = pack.precio * plan.packs;

  const agregar = () => {
    onAgregar(planId, 1, proteina);
    setAviso(`Listo: ${pack.nombre}, ${plan.nombre}.`);
  };

  return (
    <div className="panel" id="plan">
      {modo === "pedido" && lineas.length > 0 ? (
        <section className="tarjeta tarjeta--pedido" aria-label="Tu pedido">
          <p className="tarjeta__rotulo">Tu pedido</p>
          <ul className="tarjeta__lineas">
            {lineas.slice(-3).map((l) => (
              <li key={l.clave}>
                <span>
                  {l.cantidad} × {buscarPack(l.packId).nombre}
                  <small>
                    {buscarPlan(l.planId).nombre}
                    {l.proteina ? ", con proteína" : ""}
                  </small>
                </span>
              </li>
            ))}
          </ul>
          {lineas.length > 3 ? (
            <p className="tarjeta__nota">y {lineas.length - 3} más</p>
          ) : null}
          <p className="tarjeta__total num">
            <span>Total estimado</span>
            <strong>{pesos(total(lineas))}</strong>
          </p>
          <a className="tarjeta__ver" href="#pedido">
            Ver pedido
          </a>
        </section>
      ) : null}

      <section className="tarjeta" aria-label={`Plan para ${pack.nombre}`}>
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
                  onChange={() => setPlanId(p.id)}
                />
                <span>{cortos[p.id]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="tarjeta__grupo">
          <legend className="tarjeta__rotulo">Proteína en polvo</legend>
          <div className="pildoras">
            {[
              { v: false, t: "Sin" },
              { v: true, t: "Con" },
            ].map((o) => (
              <label key={o.t} className="pildora">
                <input
                  type="radio"
                  name="proteina"
                  checked={proteina === o.v}
                  onChange={() => setProteina(o.v)}
                />
                <span>{o.t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className="tarjeta__precio">
          <strong className="num" key={`${pack.id}-${planId}`}>
            {pesos(precio)}
          </strong>
          <span className="num">
            {plan.packs} {plan.packs === 1 ? "pack" : "packs"}
          </span>
        </p>
        {proteina ? (
          <p className="tarjeta__nota">
            Proteína:{" "}
            {config.precioProteina != null
              ? `${pesos(config.precioProteina)} por pack`
              : "precio por confirmar"}
          </p>
        ) : null}

        {modo === "pedido" ? (
          <button type="button" className="tarjeta__boton" onClick={agregar}>
            Agregar al pedido
          </button>
        ) : (
          <a className="tarjeta__boton" href="#pedido">
            Anotarme en la lista
          </a>
        )}
        <p className="tarjeta__pie">
          Retiro en el gimnasio o entrega en el conjunto · {config.diaEntrega}
        </p>
        <p className="visually-hidden" role="status">
          {aviso}
        </p>
      </section>
    </div>
  );
}
