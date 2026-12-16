// Descarga inmediata desde la página de gracias: /api/descarga?s=<id de la sesión de Checkout>.
// Comprueba en Stripe que la compra está pagada y es reciente, y redirige a una URL firmada de
// Supabase que caduca en 10 minutos. El enlace largo (DESCARGA_HORAS) es el que llega por correo.
//
// Variables: STRIPE_SECRET_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_BUCKET (opcional) y
//   DESCARGA_HORAS (opcional, 72): pasado ese plazo desde la compra, esta ruta deja de servir el archivo.
import { stripe, urlFirmada, nombreArchivo } from "../lib/tienda.mjs";

const aviso = (texto, estado) => new Response(`${texto}\n\nAured Studio · auredstudio.es`, {
  status: estado, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
});

export default async (req) => {
  const id = new URL(req.url).searchParams.get("s") || "";
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,}$/.test(id)) return aviso("Enlace no válido", 400);
  try {
    const s = await stripe("GET", `checkout/sessions/${id}`);
    const horas = Number(process.env.DESCARGA_HORAS) > 0 ? Number(process.env.DESCARGA_HORAS) : 72;
    const archivo = s.metadata?.archivo;
    if (s.payment_status !== "paid" || !archivo) return aviso("Esta compra aún no está pagada.", 402);
    if (Date.now() / 1000 - s.created > horas * 3600) return aviso("El enlace ha caducado. Escríbenos y te enviamos otro.", 410);
    const url = await urlFirmada(archivo, 600, nombreArchivo(archivo));
    return new Response(null, { status: 302, headers: { location: url, "cache-control": "no-store", "referrer-policy": "no-referrer" } });
  } catch (e) {
    console.error("descarga:", id, e.message);
    return aviso("No se ha podido preparar la descarga. Revisa tu correo o escríbenos.", 502);
  }
};

export const config = {
  path: "/api/descarga",
  method: ["GET"]
};
