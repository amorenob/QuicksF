import type { CSSProperties } from "react";
import { preparacion, type Pack } from "../data/packs";
import { gramosTotales } from "../lib/pedido";

/** "Qué lleva": gramos por ingrediente, nutrición y cómo prepararlo. */
export function QueLleva({ pack }: { pack: Pack }) {
  const maximo = Math.max(...pack.ingredientes.map((i) => i.gramos));
  const n = pack.nutricion;
  const nutricion = [
    { nombre: "Calorías", valor: n ? `${n.calorias} kcal` : null },
    { nombre: "Proteína", valor: n ? `${n.proteinaG} g` : null },
    { nombre: "Fibra", valor: n ? `${n.fibraG} g` : null },
  ];

  return (
    <section
      className="band band--pack lleva"
      aria-labelledby="lleva-titulo"
      id="que-lleva"
    >
      <div className="container lleva__grid">
        <header className="lleva__head">
          <h2 id="lleva-titulo">Qué lleva</h2>
          <p className="lead">
            {pack.nombre}: {gramosTotales(pack)} g pesados uno a uno, sin azúcar
            añadida.
          </p>
        </header>

        <ul className="barras" key={pack.id}>
          {pack.ingredientes.map((ing, i) => (
            <li key={ing.nombre} className="barra">
              <span className="barra__nombre">{ing.nombre}</span>
              <span className="barra__g num">{ing.gramos} g</span>
              <span
                className="barra__fill"
                aria-hidden="true"
                style={
                  { "--v": ing.gramos / maximo, "--i": i } as CSSProperties
                }
              />
            </li>
          ))}
        </ul>

        <dl className="nutri">
          {nutricion.map((x) => (
            <div key={x.nombre} className="nutri__item">
              <dt>{x.nombre}</dt>
              <dd className={x.valor ? "num" : "nutri__pendiente"}>
                {x.valor ?? "Por calcular"}
              </dd>
            </div>
          ))}
        </dl>

        <div className="prepara">
          <h3>Cómo se prepara</h3>
          <ol className="pasos">
            {preparacion.pasos.map((paso, i) => (
              <li key={paso} className="paso">
                <span className="paso__n num" aria-hidden="true">
                  {i + 1}
                </span>
                <span>{paso}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
