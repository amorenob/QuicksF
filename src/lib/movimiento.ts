import { useEffect, useRef } from "react";

/** La persona pidió menos movimiento en su teléfono o computador. */
export function menosMovimiento(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Marca con la clase `visto` cada elemento `.revela` que hay dentro cuando entra en
 * pantalla. La clase se queda: la aparición ocurre una sola vez.
 */
export function useRevelar<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const raiz = ref.current;
    if (!raiz) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("visto");
          observador.unobserve(e.target);
        }
      },
      { threshold: 0.12 },
    );
    raiz.querySelectorAll(".revela").forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);
  return ref;
}
