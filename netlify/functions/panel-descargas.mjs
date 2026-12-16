// Ventas de plantillas para el panel (Cobros › Plantillas): quién compró, descargas usadas y caducidad.
// POST { id, accion: "renovar" } da otro plazo y las descargas de nuevo, y reenvía el email.
// Solo con la sesión del panel (el mismo token que entrega /api/panel-acceso).
import { igual, json, listarVentas, cambiarVenta, enviarEnlace, enlaceDe, estadoVenta, origenDe, horas, maxDescargas } from "../lib/tienda.mjs";

const publica = (v, origen) => ({
  id: v.id, plantilla: v.plantilla, nombre: v.nombre, email: v.email, total: v.total,
  creada: v.creada, caduca: v.caduca, usos: v.usos, max: v.max,
  emails: (v.emails || []).length, emailError: v.emailError || "", enlace: enlaceDe(origen, v.id), ...estadoVenta(v)
});

export default async (req) => {
  const { PANEL_GITHUB_TOKEN } = process.env;
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!PANEL_GITHUB_TOKEN || !igual(token, PANEL_GITHUB_TOKEN)) {
    await new Promise(r => setTimeout(r, 800));
    return json({ error: "Sesión no válida. Vuelve a entrar al panel." }, 401);
  }
  const origen = origenDe(req);
  if (!process.env.DESCARGA_SECRETO) return json({ configurado: false, ventas: [] });

  try {
    if (req.method === "POST") {
      const { id, accion } = await req.json().catch(() => ({}));
      if (accion !== "renovar" || !/^cs_[A-Za-z0-9_]+$/.test(id || "")) return json({ error: "Petición no válida" }, 400);
      const v = await cambiarVenta(id, v => ({ ...v, usos: 0, max: maxDescargas(), caduca: Date.now() + horas() * 3600e3, renovada: Date.now() }));
      if (!v) return json({ error: "No existe esa venta" }, 404);
      let email = { enviado: false };
      try { email = await enviarEnlace(v, origen, { reenvio: true }); } catch (e) { email = { enviado: false, motivo: e.message }; }
      if (!email.enviado) await cambiarVenta(id, x => ({ ...x, emailError: email.motivo || "" }));
      const final = email.enviado ? await cambiarVenta(id, x => ({ ...x, emails: [...(x.emails || []), { fecha: Date.now(), id: email.id }], emailError: "" })) : v;
      return json({ venta: publica(email.enviado ? final : { ...final, emailError: email.motivo || "" }, origen), email });
    }
    const ventas = await listarVentas();
    return json({ configurado: true, ventas: ventas.slice(0, 200).map(v => publica(v, origen)) });
  } catch (e) {
    return json({ error: `No se pudieron leer las ventas: ${e.message}` }, 502);
  }
};

export const config = {
  path: "/api/panel-descargas",
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] }
};
