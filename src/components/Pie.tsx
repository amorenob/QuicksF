import type { CSSProperties } from "react";
import { config } from "../config";
import { packs } from "../data/packs";
import { PAPEL } from "../lib/pedido";
import { useRevelar } from "../lib/movimiento";

const colores = [...packs.map((p) => p.vivo), PAPEL];

export function Pie() {
  const ref = useRevelar<HTMLElement>();
  const letras = [...config.marca];
  return (
    <footer ref={ref} className="pie">
      <div className="container pie__grid">
        <p className="pie__dato">
          Barranquilla. Retiro en el gimnasio aliado o entrega en el conjunto,{" "}
          {config.diaEntrega}.
        </p>
        <p className="pie__dato">
          <strong>Precios de prueba.</strong> Pueden cambiar antes de abrir
          pedidos.
        </p>
        <p className="pie__legal">
          Privacidad (Ley 1581 de 2012): usamos tu nombre y tu número solo para
          responderte. Esta página no guarda datos; todo va en el mensaje de
          WhatsApp que tú envías. Por ese mismo chat puedes pedir que corrijamos
          o borremos tus datos.
        </p>
      </div>
      {/* El nombre se llena de color letra por letra, como un vaso que se sirve. */}
      <p
        className="container pie__nombre revela"
        style={{ "--n": letras.length } as CSSProperties}
      >
        <span className="visually-hidden">{config.marca}</span>
        <span className="pie__letras" aria-hidden="true">
          {letras.map((letra, i) =>
            letra === " " ? (
              <span key={i}>&nbsp;</span>
            ) : (
              <span
                key={i}
                className="letra"
                data-letra={letra}
                style={
                  {
                    "--i": i,
                    "--c": colores[i % colores.length],
                  } as CSSProperties
                }
              >
                {letra}
              </span>
            ),
          )}
        </span>
      </p>
    </footer>
  );
}
