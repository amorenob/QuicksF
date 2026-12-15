import { useState } from "react";
import { ConTema } from "./ConTema";
import { Button } from "@astryxdesign/core/Button";
import { NumberInput } from "@astryxdesign/core/NumberInput";
import { SelectableCard } from "@astryxdesign/core/SelectableCard";
import { SelectableCardGroup } from "@astryxdesign/core/SelectableCardGroup";
import { Stack } from "@astryxdesign/core/Stack";
import { Switch } from "@astryxdesign/core/Switch";
import { Text } from "@astryxdesign/core/Text";
import { config, modoActivo, planes, type PlanId } from "../config";
import type { Pack } from "../data/packs";
import { pesos } from "../lib/pedido";

interface Props {
  pack: Pack;
  onAgregar: (planId: PlanId, cantidad: number, proteina: boolean) => void;
}

/** En modo lista de espera solo se muestran los planes y sus precios. */
function PlanesInfo({ pack }: { pack: Pack }) {
  return (
    <section
      className="band band--paper plan"
      aria-labelledby="plan-titulo"
      id="plan"
    >
      <div className="container plan__grid">
        <header className="plan__head">
          <h2 id="plan-titulo">Los planes</h2>
          <p className="lead">
            Precios de <strong>{pack.nombre}</strong>. Todavía no tomamos
            pedidos: anótate abajo y te avisamos.
          </p>
        </header>
        <table className="planes-tabla">
          <caption className="visually-hidden">
            Planes y precios de {pack.nombre}
          </caption>
          <thead>
            <tr>
              <th scope="col">Plan</th>
              <th scope="col">Packs</th>
              <th scope="col" className="num">
                Precio
              </th>
            </tr>
          </thead>
          <tbody>
            {planes.map((p) => (
              <tr key={p.id}>
                <th scope="row">{p.nombre}</th>
                <td className="num">{p.packs}</td>
                <td className="num">{pesos(pack.precio * p.packs)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Elegir plan, cantidad y proteína para el pack que está en pantalla. */
export default function PlanPicker({ pack, onAgregar }: Props) {
  if (modoActivo() === "lista-espera") return <PlanesInfo pack={pack} />;
  return (
    <ConTema>
      <PlanForm pack={pack} onAgregar={onAgregar} />
    </ConTema>
  );
}

function PlanForm({ pack, onAgregar }: Props) {
  const [planId, setPlanId] = useState<PlanId>("semana");
  const [cantidad, setCantidad] = useState(1);
  const [proteina, setProteina] = useState(false);
  const [aviso, setAviso] = useState("");

  const plan = planes.find((p) => p.id === planId) ?? planes[0];
  const subtotal = pack.precio * plan.packs * cantidad;
  const precioProteina =
    config.precioProteina != null
      ? `${pesos(config.precioProteina)} por pack`
      : "precio por confirmar";

  const agregar = () => {
    onAgregar(planId, cantidad, proteina);
    const unidades = plan.packs * cantidad;
    setAviso(
      `Agregaste ${unidades} ${unidades === 1 ? "pack" : "packs"} de ${pack.nombre}.`,
    );
  };

  return (
    <section
      className="band band--paper plan"
      aria-labelledby="plan-titulo"
      id="plan"
    >
      <div className="container plan__grid">
        <header className="plan__head">
          <h2 id="plan-titulo">Elige tu plan</h2>
          <p className="lead">
            Para <strong>{pack.nombre}</strong>. Pagas al recibir, no en línea.
          </p>
        </header>

        <Stack gap={5} className="plan__form">
          <SelectableCardGroup
            label="Plan"
            isLabelHidden
            value={planId}
            onChange={(v: string) => setPlanId(v as PlanId)}
            orientation="vertical"
          >
            {planes.map((p) => (
              <SelectableCard
                key={p.id}
                value={p.id}
                label={p.nombre}
                padding={3}
              >
                <Stack
                  direction="horizontal"
                  justify="between"
                  align="center"
                  gap={3}
                >
                  <Stack gap={0.5}>
                    <Text weight="semibold">{p.nombre}</Text>
                    <Text color="secondary">
                      {p.detalle}, {p.packs} {p.packs === 1 ? "pack" : "packs"}
                    </Text>
                  </Stack>
                  <Text weight="semibold" hasTabularNumbers>
                    {pesos(pack.precio * p.packs)}
                  </Text>
                </Stack>
              </SelectableCard>
            ))}
          </SelectableCardGroup>

          <NumberInput
            label="Cantidad"
            description={`Cuántas veces quieres el plan “${plan.nombre}”.`}
            value={cantidad}
            onChange={(v) =>
              setCantidad(Math.max(1, Math.min(10, Math.round(v || 1))))
            }
            min={1}
            max={10}
            isIntegerOnly
            hasNumberSteppers
            width="10rem"
          />

          <Switch
            label="Agregar proteína en polvo"
            description={`Extra opcional, ${precioProteina}.`}
            value={proteina}
            onChange={setProteina}
          />

          <Stack
            direction="horizontal"
            justify="between"
            align="center"
            gap={3}
            wrap="wrap"
          >
            <Text size="xl" weight="semibold" hasTabularNumbers>
              {pesos(subtotal)}
            </Text>
            <Button
              variant="primary"
              size="lg"
              label="Agregar al pedido"
              onClick={agregar}
            />
          </Stack>
          <p className="plan__aviso" role="status">
            {aviso}
          </p>
        </Stack>
      </div>
    </section>
  );
}
