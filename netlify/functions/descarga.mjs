// Datos para la página /descarga.html: con el id de la compra que pone Stripe al volver (?sesion=cs_…)
// o con el enlace personal (?compra=…), devuelve la plantilla, el enlace, la caducidad y las descargas que quedan.
import { stripe, asegurarVenta, leerVenta, idDeToken, enlaceDe, estadoVenta, origenDe, json } from "../lib/tienda.mjs";

export default async (req) => {
  const q = new URL(req.url).searchParams;
  const origen = origenDe(req);
  let venta = null;

  if (q.get("compra")) {
    const id = idDeToken(q.get("compra"));
    if (!id) return json({ error: "Este enlace no es válido." }, 404);
    venta = await leerVenta(id);
  } else if (/^cs_[A-Za-z0-9_]+$/.test(q.get("sesion") || "")) {
    let sesion;
    try { sesion = await stripe(`checkout/sessions/${q.get("sesion")}`); }
    catch (e) { return json({ error: "No encontramos esta compra." }, 404); }
    if (sesion.metadata?.tipo !== "plantilla") return json({ error: "No encontramos esta compra." }, 404);
    if (sesion.payment_status !== "paid") return json({ pendiente: true, email: sesion.customer_details?.email || "" });
    // Si el aviso de Stripe aún no ha llegado, la compra se registra aquí (el email lo manda el aviso).
    venta = await asegurarVenta(sesion);
  } else return json({ error: "Falta el código de la compra." }, 400);

  if (!venta) return json({ error: "No encontramos esta compra." }, 404);
  return json({
    plantilla: venta.nombre,
    email: venta.email,
    enlace: enlaceDe(origen, venta.id),
    caduca: venta.caduca,
    max: venta.max,
    ...estadoVenta(venta)
  });
};

export const config = {
  path: "/api/descarga",
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] }
};
