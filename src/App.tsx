import { lazy, Suspense, useEffect, useState } from "react";
import { config, modoActivo, type PlanId } from "./config";
import { packs } from "./data/packs";
import {
  agregar,
  PAPEL,
  pesos,
  tintaSobre,
  total,
  totalPacks,
  type LineaPedido,
} from "./lib/pedido";
import { PackStage } from "./components/PackStage";
import { QueLleva } from "./components/QueLleva";

// Las partes con Astryx cargan aparte, para que el escenario de packs salga primero.
const PlanPicker = lazy(() => import("./components/PlanPicker"));
const Pedido = lazy(() => import("./components/Pedido"));
const ListaEspera = lazy(() => import("./components/ListaEspera"));

function Cargando({ id, alto }: { id?: string; alto: string }) {
  return (
    <section
      id={id}
      className="band band--paper cargando"
      style={{ minHeight: alto }}
      aria-busy="true"
    />
  );
}
import { Pie } from "./components/Pie";

export default function App() {
  const modo = modoActivo();
  const [indice, setIndice] = useState(0);
  const [lineas, setLineas] = useState<LineaPedido[]>([]);
  const pack = packs[indice];

  // Cada pack pinta la página: color principal, oscuro y la tinta con mejor contraste.
  useEffect(() => {
    const raiz = document.documentElement.style;
    raiz.setProperty("--pack", pack.color);
    raiz.setProperty("--pack-dark", pack.colorOscuro);
    raiz.setProperty("--pack-ink", tintaSobre(pack.color));
    raiz.setProperty(
      "--pack-dark-ink",
      tintaSobre(pack.colorOscuro) === PAPEL
        ? "var(--color-paper)"
        : "var(--color-ink)",
    );
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", pack.color);
  }, [pack]);

  useEffect(() => {
    document.title = `${config.marca}: tu batido fit en 40 segundos`;
  }, []);

  const alAgregar = (planId: PlanId, cantidad: number, proteina: boolean) =>
    setLineas((ls) =>
      agregar(ls, { packId: pack.id, planId, cantidad, proteina }),
    );

  const cuantos = totalPacks(lineas);

  return (
    <>
      <a className="saltar" href="#pedido">
        Ir {modo === "pedido" ? "al pedido" : "a la lista de espera"}
      </a>
      <header className="nav">
        <div className="container nav__row">
          <p className="nav__marca">{config.marca}</p>
          <a className="nav__link" href="#pedido">
            {modo === "pedido"
              ? cuantos > 0
                ? `Tu pedido (${cuantos})`
                : "Tu pedido"
              : "Lista de espera"}
          </a>
        </div>
      </header>

      <main>
        <PackStage indice={indice} onCambiar={setIndice} />
        <Suspense fallback={<Cargando alto="32rem" />}>
          <PlanPicker pack={pack} onAgregar={alAgregar} />
        </Suspense>
        <QueLleva pack={pack} />
        <Suspense fallback={<Cargando id="pedido" alto="40rem" />}>
          {modo === "pedido" ? (
            <Pedido
              lineas={lineas}
              onCantidad={(clave, cantidad) =>
                setLineas((ls) =>
                  ls.map((l) => (l.clave === clave ? { ...l, cantidad } : l)),
                )
              }
              onQuitar={(clave) =>
                setLineas((ls) => ls.filter((l) => l.clave !== clave))
              }
            />
          ) : (
            <ListaEspera packInicial={pack.id} />
          )}
        </Suspense>
      </main>

      <Pie />

      {modo === "pedido" && cuantos > 0 ? (
        <aside className="barra-compra" aria-label="Resumen rápido">
          <p className="num">
            {cuantos} {cuantos === 1 ? "pack" : "packs"}, {pesos(total(lineas))}
          </p>
          <a className="barra-compra__ir" href="#pedido">
            Ver pedido
          </a>
        </aside>
      ) : null}
    </>
  );
}
