import { preparacion } from "../data/packs";

const frases = [
  "Barranquilla",
  `Listo en ${preparacion.segundos} segundos`,
  "Fruta de la región",
  "Sin azúcar añadida",
  "Porciones exactas",
];

/** Banda oscura que corre despacio bajo el escenario, como en el reel. */
export function Banda() {
  return (
    <section className="banda" aria-label="En pocas palabras">
      <div className="banda__pista">
        {[0, 1, 2, 3].map((copia) => (
          <ul
            key={copia}
            className="banda__grupo"
            aria-hidden={copia > 0 ? true : undefined}
          >
            {frases.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
