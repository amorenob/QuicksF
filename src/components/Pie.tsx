import { config } from "../config";

export function Pie() {
  return (
    <footer className="pie">
      <div className="container pie__grid">
        <p className="pie__marca">{config.marca}</p>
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
    </footer>
  );
}
