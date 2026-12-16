// Aviso de Stripe cuando se paga una plantilla: crea el enlace personal y lo manda por email (Resend).
// En Stripe: Developers > Webhooks > Add endpoint → https://auredstudio.es/api/stripe-webhook
//   eventos: checkout.session.completed y checkout.session.async_payment_succeeded
//   su «Signing secret» (whsec_…) va en la variable STRIPE_WEBHOOK_SECRET de Netlify.
import { firmaStripeValida, asegurarVenta, cambiarVenta, enviarEnlace, origenDe, json } from "../lib/tienda.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Solo POST" }, 405);
  const cuerpo = await req.text();
  if (!firmaStripeValida(cuerpo, req.headers.get("stripe-signature"), process.env.STRIPE_WEBHOOK_SECRET))
    return json({ error: "Firma no válida" }, 400);

  const evento = JSON.parse(cuerpo);
  const sesion = evento.data?.object;
  const tipos = ["checkout.session.completed", "checkout.session.async_payment_succeeded"];
  // Solo plantillas pagadas (las webs a medida también pasan por Stripe y no llevan descarga).
  if (!tipos.includes(evento.type) || sesion?.metadata?.tipo !== "plantilla" || sesion.payment_status !== "paid")
    return json({ recibido: true, ignorado: true });

  const origen = origenDe(req);
  const venta = await asegurarVenta(sesion);
  if (!venta.emails?.length) {
    try {
      const r = await enviarEnlace(venta, origen);
      if (r.enviado) await cambiarVenta(venta.id, v => (v.emails?.length ? null : { ...v, emails: [{ fecha: Date.now(), id: r.id }], emailError: "" }));
      else { console.warn("Email de descarga no enviado:", r.motivo); await cambiarVenta(venta.id, v => ({ ...v, emailError: r.motivo })); }
    } catch (e) {
      // Se responde 500 para que Stripe lo reintente; Resend no duplica el email gracias a la clave de idempotencia.
      console.error("Resend:", e.message);
      await cambiarVenta(venta.id, v => ({ ...v, emailError: e.message })).catch(() => {});
      return json({ error: "No se pudo enviar el email" }, 500);
    }
  }
  return json({ recibido: true });
};

export const config = { path: "/api/stripe-webhook" };
