import { useEffect, useState, type CSSProperties } from "react";
import { pesos } from "../lib/pedido";
import { menosMovimiento } from "../lib/movimiento";

/**
 * Texto que sube palabra por palabra desde una ventana recortada, como en el reel.
 * `linea` es el puesto del renglón: los de abajo salen y entran un poco después.
 */
export function Palabras({ texto, linea }: { texto: string; linea: number }) {
  return texto.split(" ").map((palabra, i) => (
    <span key={`${palabra}${i}`}>
      {i > 0 ? " " : null}
      <span className="corte">
        <span
          className="sube"
          style={{ "--l": linea, "--w": Math.min(i, 8) } as CSSProperties}
        >
          {palabra}
        </span>
      </span>
    </span>
  ));
}

/** Cuándo empieza a contar y cuánto dura, en ms desde el toque. */
const CUENTA_INICIO = 820;
const CUENTA_DURA = 420;

/** Precio que cuenta desde el del pack anterior hasta el suyo, frenando al final. */
export function PrecioQueCuenta({
  valor,
  desde,
  activo,
}: {
  valor: number;
  desde: number;
  activo: boolean;
}) {
  const [visto, setVisto] = useState(valor);

  useEffect(() => {
    if (!activo || desde === valor || menosMovimiento()) {
      setVisto(valor);
      return;
    }
    let cuadro = 0;
    const inicio = performance.now() + CUENTA_INICIO;
    setVisto(desde);
    const paso = (ahora: number) => {
      const t = Math.min(1, Math.max(0, (ahora - inicio) / CUENTA_DURA));
      const suave = 1 - (1 - t) ** 3;
      setVisto(Math.round(desde + (valor - desde) * suave));
      if (t < 1) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(cuadro);
  }, [activo, desde, valor]);

  return (
    <>
      <span aria-hidden="true">{pesos(visto)}</span>
      <span className="visually-hidden">{pesos(valor)}</span>
    </>
  );
}
