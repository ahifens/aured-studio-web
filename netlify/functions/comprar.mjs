// Compra de una plantilla: crea una sesión de Stripe Checkout y devuelve su URL.
//
// El navegador solo envía el slug; precio, nombre y archivo se leen en el servidor del catálogo
// (assets/js/data.js), así nadie puede pagar otro precio. Solo se venden las plantillas con `archivo`.
//
// Variables de entorno (Netlify > Project configuration > Environment variables):
//   STRIPE_SECRET_KEY    clave secreta (sk_…) o restringida (rk_…) con escritura en Checkout Sessions
//   STRIPE_TAX_RATE_ID   opcional: tipo de IVA creado en Stripe (txr_…). Con él, Stripe suma el IVA y lo
//                        muestra aparte; sin él se cobra el precio con el 21 % ya incluido.
//   STRIPE_FACTURAS      opcional: «1» para que Stripe emita factura de cada compra (tiene coste en Stripe)
import { IVA, json, catalogo, stripe } from "../lib/tienda.mjs";

const LOCALES = { es: "es", ca: "es", en: "en", fr: "fr", de: "de", ja: "ja" };

// Aviso de desistimiento en contenido digital (art. 103 m) TRLGDCU). Pendiente de revisión del asesor.
const AVISO = {
  es: "Al pagar aceptas que la descarga empiece de inmediato y reconoces que, por ser contenido digital, pierdes el derecho de desistimiento.",
  en: "By paying you agree that the download starts immediately and acknowledge that, as digital content, you lose the right of withdrawal."
};

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);
  if (!process.env.STRIPE_SECRET_KEY) return json({ error: "La venta online aún no está activa. Escríbenos y te la enviamos." }, 503);

  let datos = {};
  try { datos = await req.json(); } catch { /* cuerpo vacío o no JSON */ }
  const slug = String(datos.plantilla || "").trim();
  const idioma = LOCALES[datos.idioma] ? datos.idioma : "es";
  const origen = new URL(req.url).origin;

  try {
    const t = (await catalogo(origen)).find(p => p.slug === slug);
    if (!t || !t.archivo || !(t.precio > 0)) return json({ error: "Esta plantilla no está a la venta online." }, 404);

    const { STRIPE_TAX_RATE_ID, STRIPE_FACTURAS } = process.env;
    const centimos = Math.round(t.precio * 100);
    const meta = { plantilla: t.slug, nombre: t.nombre, archivo: t.archivo, idioma };
    const linea = {
      quantity: 1,
      price_data: {
        currency: "eur",
        product_data: { name: `Plantilla ${t.nombre}`, description: t.resumen || undefined },
        unit_amount: STRIPE_TAX_RATE_ID ? centimos : Math.round(centimos * (1 + IVA))
      }
    };
    if (STRIPE_TAX_RATE_ID) {
      linea.price_data.tax_behavior = "exclusive";
      linea.tax_rates = [STRIPE_TAX_RATE_ID];
    } else {
      linea.price_data.product_data.description = `${t.resumen ? t.resumen + " · " : ""}IVA (21 %) incluido`;
    }

    const sesion = await stripe("POST", "checkout/sessions", {
      mode: "payment",
      line_items: [linea],
      locale: LOCALES[idioma],
      metadata: meta,
      payment_intent_data: { metadata: meta, description: `Plantilla ${t.nombre}` },
      billing_address_collection: "required",
      custom_text: { submit: { message: idioma === "es" || idioma === "ca" ? AVISO.es : AVISO.en } },
      invoice_creation: STRIPE_FACTURAS === "1" ? { enabled: true } : undefined,
      success_url: `${origen}/gracias.html?compra={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origen}/plantillas.html?pago=cancelado`
    });
    return json({ url: sesion.url });
  } catch (e) {
    console.error("comprar:", e.message);
    return json({ error: "No se ha podido iniciar el pago. Inténtalo de nuevo o escríbenos." }, 502);
  }
};

export const config = {
  path: "/api/comprar",
  method: ["POST"]
};
