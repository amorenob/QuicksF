import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { config, modoActivo } from "./config";
import { packs, type Pack } from "./data/packs";
import {
  agregar,
  buscarPlan,
  fondoLegible,
  PAPEL,
  pesos,
  subtotal,
  tintaSobre,
  total,
  totalPacks,
  type LineaPedido,
} from "./lib/pedido";
import { Banda } from "./components/Banda";
import { PackStage } from "./components/PackStage";
import { Pie } from "./components/Pie";
import { QueLleva } from "./components/QueLleva";
import { Sabores } from "./components/Sabores";
import { TarjetaPlan, type Eleccion } from "./components/TarjetaPlan";
import { Toques } from "./components/Toques";

// Las partes con Astryx cargan aparte, para que el escenario de packs salga primero.
const Pedido = lazy(() => import("./components/Pedido"));
const ListaEspera = lazy(() => import("./components/ListaEspera"));

/** Cuánto dura en pantalla el aviso de "agregado", en ms (medido en el reel). */
const AVISO_DURA = 2400;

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

export default function App() {
  const modo = modoActivo();
  const [indice, setIndice] = useState(0);
  const [lineas, setLineas] = useState<LineaPedido[]>([]);
  const [eleccion, setEleccion] = useState<Eleccion>({
    planId: "semana",
    proteina: false,
    cantidad: 1,
  });
  const [aviso, setAviso] = useState({ texto: "", visible: false });
  const relojAviso = useRef<number | undefined>(undefined);
  // El botón de la tarjeta todavía no se ha visto: está más abajo en la pantalla.
  const botonTarjeta = useRef<HTMLDivElement>(null);
  const [tarjetaAbajo, setTarjetaAbajo] = useState(false);
  const pack = packs[indice];

  // Cada pack pinta la página. Los colores están registrados en app.css (@property),
  // así que el navegador los funde del viejo al nuevo.
  useEffect(() => {
    const raiz = document.documentElement.style;
    const fondo = fondoLegible(pack.color, pack.colorOscuro);
    raiz.setProperty("--pack", fondo);
    raiz.setProperty("--pack-dark", pack.colorOscuro);
    raiz.setProperty("--pack-ink", tintaSobre(fondo));
    raiz.setProperty("--acento", pack.acento);
    raiz.setProperty(
      "--vidrio",
      tintaSobre(fondo) === PAPEL
        ? "rgb(0 0 0 / 0.2)"
        : "rgb(255 255 255 / 0.24)",
    );
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", fondo);
  }, [pack]);

  useEffect(() => {
    document.title = `${config.marca}: tu batido fit en 40 segundos`;
    return () => window.clearTimeout(relojAviso.current);
  }, []);

  useEffect(() => {
    const boton = botonTarjeta.current;
    if (!boton) return;
    const observador = new IntersectionObserver(([e]) =>
      setTarjetaAbajo(!e.isIntersecting && e.boundingClientRect.top > 0),
    );
    observador.observe(boton);
    return () => observador.disconnect();
  }, []);

  const sumar = (p: Pack, e: Eleccion) => {
    setLineas((ls) => agregar(ls, { packId: p.id, ...e }));
    setAviso({ texto: `${p.nombre} se agregó a tu pedido`, visible: true });
    window.clearTimeout(relojAviso.current);
    relojAviso.current = window.setTimeout(
      () => setAviso((a) => ({ ...a, visible: false })),
      AVISO_DURA,
    );
  };
  const sumarElegido = () => {
    sumar(pack, eleccion);
    setEleccion((e) => ({ ...e, cantidad: 1 }));
  };

  const ver = (k: number) => {
    setIndice(k);
    document.getElementById("packs")?.scrollIntoView();
  };

  const cuantos = totalPacks(lineas);
  const plan = buscarPlan(eleccion.planId);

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
        <PackStage
          indice={indice}
          onCambiar={setIndice}
          panel={
            <TarjetaPlan
              pack={pack}
              eleccion={eleccion}
              onElegir={(cambio) => setEleccion((e) => ({ ...e, ...cambio }))}
              onAgregar={sumarElegido}
              refBoton={botonTarjeta}
            />
          }
        />
        <Banda />
        <Sabores
          onVer={ver}
          onSumar={
            modo === "pedido"
              ? (p) =>
                  sumar(p, { planId: "suelto", proteina: false, cantidad: 1 })
              : undefined
          }
        />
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

      <p className={aviso.visible ? "aviso visible" : "aviso"} role="status">
        {aviso.texto}
      </p>

      {tarjetaAbajo ? (
        <aside className="barra-compra barra-compra--pack" aria-label="Pack en pantalla">
          <p>
            <strong>{pack.nombre}</strong>
            <span className="num">
              {plan.nombre},{" "}
              {pesos(subtotal({ clave: "", packId: pack.id, ...eleccion }))}
            </span>
          </p>
          {modo === "pedido" ? (
            <button
              type="button"
              className="barra-compra__ir"
              onClick={sumarElegido}
            >
              Agregar
            </button>
          ) : (
            <a className="barra-compra__ir" href="#pedido">
              Anotarme
            </a>
          )}
        </aside>
      ) : modo === "pedido" && cuantos > 0 ? (
        <aside className="barra-compra" aria-label="Resumen rápido">
          <p className="num">
            {cuantos} {cuantos === 1 ? "pack" : "packs"}, {pesos(total(lineas))}
          </p>
          <a className="barra-compra__ir" href="#pedido">
            Ver pedido
          </a>
        </aside>
      ) : null}
      <Toques />
    </>
  );
}
