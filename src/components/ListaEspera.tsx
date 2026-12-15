import { useState } from "react";
import { ConTema } from "./ConTema";
import { Button } from "@astryxdesign/core/Button";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { Selector } from "@astryxdesign/core/Selector";
import { Stack } from "@astryxdesign/core/Stack";
import { TextInput } from "@astryxdesign/core/TextInput";
import { packs } from "../data/packs";
import {
  enlaceWhatsApp,
  mensajeListaEspera,
  type FormaEntrega,
} from "../lib/pedido";

/** Modo lista de espera: recoge interesados y termina en un mensaje de WhatsApp. */
function ListaEsperaForm({ packInicial }: { packInicial: string }) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [favorito, setFavorito] = useState<string>(packInicial);
  const [forma, setForma] = useState<FormaEntrega>("retiro");
  const [errores, setErrores] = useState<{
    nombre?: string;
    telefono?: string;
  }>({});

  const enlace = enlaceWhatsApp(
    mensajeListaEspera({ nombre, telefono, packFavorito: favorito, forma }),
  );

  // El botón es un enlace normal a wa.me; solo se frena si faltan datos.
  const enviar = (e: { preventDefault: () => void }) => {
    const digitos = telefono.replace(/\D/g, "");
    const nuevos: typeof errores = {};
    if (!nombre.trim()) nuevos.nombre = "Escribe tu nombre.";
    if (digitos.length < 10)
      nuevos.telefono =
        "Escribe tu número de 10 dígitos, por ejemplo 300 123 4567.";
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) e.preventDefault();
  };

  return (
    <section
      className="band band--paper2 pedido"
      aria-labelledby="espera-titulo"
      id="pedido"
    >
      <div className="container pedido__grid">
        <header className="pedido__head">
          <h2 id="espera-titulo">Anótate en la lista</h2>
          <p className="lead">
            Estamos terminando los permisos. Te escribimos cuando abramos
            pedidos.
          </p>
        </header>

        <Stack gap={5} className="pedido__form">
          <TextInput
            label="Tu nombre"
            value={nombre}
            onChange={setNombre}
            autoComplete="name"
            isRequired
            size="lg"
            status={
              errores.nombre
                ? { type: "error", message: errores.nombre }
                : undefined
            }
          />
          <TextInput
            label="Tu WhatsApp"
            type="tel"
            inputMode="tel"
            value={telefono}
            onChange={setTelefono}
            autoComplete="tel"
            isRequired
            size="lg"
            status={
              errores.telefono
                ? { type: "error", message: errores.telefono }
                : undefined
            }
          />
          <Selector
            label="Tu pack favorito"
            size="lg"
            options={[
              ...packs.map((p) => ({ value: p.id, label: p.nombre })),
              { value: "ninguno", label: "Todavía no sé" },
            ]}
            value={favorito}
            onChange={(v) => setFavorito(v ?? "ninguno")}
          />
          <SegmentedControl
            label="Cómo lo recibirías"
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
          <Button
            variant="whatsapp"
            size="lg"
            label="Enviar por WhatsApp"
            href={enlace}
            onClick={enviar}
          />
          <p className="nota">
            Se abre WhatsApp con tu mensaje listo para enviar.
          </p>
        </Stack>
      </div>
    </section>
  );
}

export default function ListaEspera(
  props: Parameters<typeof ListaEsperaForm>[0],
) {
  return (
    <ConTema>
      <ListaEsperaForm {...props} />
    </ConTema>
  );
}
