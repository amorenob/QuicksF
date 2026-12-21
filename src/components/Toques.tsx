import { useEffect, useRef } from "react";
import { menosMovimiento } from "../lib/movimiento";

const TOCABLE = "button, a, label";

/**
 * Respuesta al toque, como el dedo del reel: un punto claro y un anillo que se abre
 * y se apaga. En computador, además, un punto de color sigue al cursor y se vuelve
 * una lupa de vidrio con el nombre del pack sobre las miniaturas (`data-lente`).
 */
export function Toques() {
  const capa = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const letrero = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (menosMovimiento()) return;
    const alPresionar = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.(TOCABLE)) return;
      const marca = document.createElement("span");
      marca.className = "toque";
      marca.style.left = `${e.clientX}px`;
      marca.style.top = `${e.clientY}px`;
      marca.addEventListener("animationend", (fin) => {
        if (fin.target === marca && !fin.pseudoElement) marca.remove();
      });
      capa.current?.append(marca);
    };
    document.addEventListener("pointerdown", alPresionar);
    return () => document.removeEventListener("pointerdown", alPresionar);
  }, []);

  useEffect(() => {
    const punto = cursor.current;
    const conMouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!punto || menosMovimiento() || !conMouse.matches) return;
    let x = 0;
    let y = 0;
    let vx = 0;
    let vy = 0;
    let cuadro = 0;
    const seguir = () => {
      vx += (x - vx) * 0.25;
      vy += (y - vy) * 0.25;
      punto.style.transform = `translate(${vx}px, ${vy}px)`;
      cuadro =
        Math.abs(x - vx) + Math.abs(y - vy) > 0.3
          ? requestAnimationFrame(seguir)
          : 0;
    };
    const alMover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!punto.classList.contains("activo")) {
        vx = x;
        vy = y;
        punto.classList.add("activo");
      }
      const lente = (e.target as Element)
        .closest?.("[data-lente]")
        ?.getAttribute("data-lente");
      punto.classList.toggle("lente", Boolean(lente));
      if (lente && letrero.current) letrero.current.textContent = lente;
      if (!cuadro) cuadro = requestAnimationFrame(seguir);
    };
    const alSalir = () => punto.classList.remove("activo", "lente");
    document.addEventListener("pointermove", alMover);
    document.documentElement.addEventListener("pointerleave", alSalir);
    return () => {
      cancelAnimationFrame(cuadro);
      document.removeEventListener("pointermove", alMover);
      document.documentElement.removeEventListener("pointerleave", alSalir);
    };
  }, []);

  return (
    <div ref={capa} className="toques" aria-hidden="true">
      <div ref={cursor} className="cursor">
        <span className="cursor__disco">
          <span ref={letrero} />
        </span>
      </div>
    </div>
  );
}
