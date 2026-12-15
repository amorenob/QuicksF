import { useState } from "react";
import { ConTema } from "./ConTema";
import { Button } from "@astryxdesign/core/Button";
import { NumberInput } from "@astryxdesign/core/NumberInput";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { Selector } from "@astryxdesign/core/Selector";
import { Stack } from "@astryxdesign/core/Stack";
import { TextInput } from "@astryxdesign/core/TextInput";
import { config } from "../config";
import {
  buscarPack,
  buscarPlan,
  enlaceWhatsApp,
  mensajePedido,
  packsDeLinea,
  pesos,
  subtotal,
  textoEntrega,
  total,
  totalPacks,
  type FormaEntrega,
  type LineaPedido,
} from "../lib/pedido";

interface Props {
  lineas: LineaPedido[];
  onCantidad: (clave: string, cantidad: number) => void;
  onQuitar: (clave: string) => void;
}

/** Resumen del pedido, retiro o entrega, nombre y el botón de WhatsApp (modo pedido). */
function PedidoForm({ lineas, onCantidad, onQuitar }: Props) {
  const [forma, setForma] = useState<FormaEntrega>("retiro");
  const [puntoId, setPuntoId] = useState(config.puntosRetiro[0]?.id ?? "");
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState("");
  const conProteinaSinPrecio =
    config.precioProteina == null && lineas.some((l) => l.proteina);

  const enlace = enlaceWhatsApp(
    mensajePedido({ lineas, forma, puntoId, nombre }),
  );

  // El botón es un enlace normal a wa.me; solo se frena si faltan datos.
  const pedir = (e: { preventDefault: () => void }) => {
    if (lineas.length === 0) {
      e.preventDefault();
      setError("Tu pedido está vacío. Agrega al menos un pack.");
      return;
    }
    if (!nombre.trim()) {
      e.preventDefault();
      setError("Escribe tu nombre para saber de quién es el pedido.");
      return;
    }
    setError("");
  };

  return (
    <section
      className="band band--paper2 pedido"
      aria-labelledby="pedido-titulo"
      id="pedido"
    >
      <div className="container pedido__grid">
        <header className="pedido__head">
          <h2 id="pedido-titulo">Tu pedido</h2>
          <p className="lead">Lo terminas por WhatsApp. Pagas al recibir.</p>
        </header>

        <Stack gap={5} className="pedido__form">
          {lineas.length === 0 ? (
            <p className="pedido__vacio">
              Todavía no agregas packs. Elige uno arriba y toca “Agregar al
              pedido”.
            </p>
          ) : (
            <ul className="lineas" aria-label="Packs en tu pedido">
              {lineas.map((l) => {
                const pack = buscarPack(l.packId);
                const plan = buscarPlan(l.planId);
                const unidades = packsDeLinea(l);
                return (
                  <li key={l.clave} className="linea">
                    <span
                      className="linea__color"
                      style={{ background: pack.color }}
                      aria-hidden="true"
                    />
                    <span className="linea__texto">
                      <strong>{pack.nombre}</strong>
                      <span>
                        {plan.nombre}, {unidades}{" "}
                        {unidades === 1 ? "pack" : "packs"}
                        {l.proteina ? ", con proteína" : ""}
                      </span>
                    </span>
                    <span className="linea__precio num">
                      {pesos(subtotal(l))}
                    </span>
                    <span className="linea__acciones">
                      <NumberInput
                        label={`Cantidad de ${pack.nombre}, ${plan.nombre}`}
                        isLabelHidden
                        value={l.cantidad}
                        onChange={(v) =>
                          onCantidad(
                            l.clave,
                            Math.max(1, Math.min(10, Math.round(v || 1))),
                          )
                        }
                        min={1}
                        max={10}
                        isIntegerOnly
                        hasNumberSteppers
                        size="sm"
                        width="6rem"
                      />
                      <Button
                        label={`Quitar ${pack.nombre}, ${plan.nombre}`}
                        variant="ghost"
                        size="sm"
                        onClick={() => onQuitar(l.clave)}
                      >
                        Quitar
                      </Button>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          <dl className="totales">
            <div>
              <dt>Packs</dt>
              <dd className="num">{totalPacks(lineas)}</dd>
            </div>
            <div>
              <dt>Total estimado</dt>
              <dd className="num totales__total">{pesos(total(lineas))}</dd>
            </div>
          </dl>
          {conProteinaSinPrecio ? (
            <p className="nota">
              La proteína tiene precio por confirmar y no está sumada.
            </p>
          ) : null}

          <SegmentedControl
            label="Cómo recibes tu pedido"
            value={forma}
            onChange={(v) => setForma(v as FormaEntrega)}
            layout="fill"
            size="lg"
          >
            <SegmentedControlItem
              value="retiro"
              label="Retiro en el gimnasio"
            />
            <SegmentedControlItem
              value="entrega"
              label="Entrega en el conjunto"
            />
          </SegmentedControl>

          {forma === "retiro" && config.puntosRetiro.length > 1 ? (
            <Selector
              label="Punto de retiro"
              options={config.puntosRetiro.map((p) => ({
                value: p.id,
                label: p.nombre,
              }))}
              value={puntoId}
              onChange={(v) => setPuntoId(v ?? config.puntosRetiro[0].id)}
            />
          ) : null}
          <p className="nota">{textoEntrega(forma, puntoId)}.</p>

          <TextInput
            label="Tu nombre"
            value={nombre}
            onChange={setNombre}
            autoComplete="name"
            isRequired
            size="lg"
          />

          <Button
            variant="whatsapp"
            size="lg"
            label="Pedir por WhatsApp"
            href={enlace}
            onClick={pedir}
          />
          <p className="form__error" role="alert">
            {error}
          </p>
        </Stack>
      </div>
    </section>
  );
}

export default function Pedido(props: Parameters<typeof PedidoForm>[0]) {
  return (
    <ConTema>
      <PedidoForm {...props} />
    </ConTema>
  );
}
