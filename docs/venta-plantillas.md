# Venta de plantillas

Flujo: **Comprar** (plantillas.html) → `/api/comprar` crea un pago en **Stripe Checkout** → al pagarse,
Stripe avisa a `/api/stripe-webhook` → se genera un **enlace firmado y con caducidad** al ZIP en
**Supabase Storage (bucket privado)** → **Resend** lo envía al email de la compra. En `gracias.html`
el cliente también puede descargarla al momento (`/api/descarga`, enlace de 10 minutos).

Nada se activa hasta completar estos pasos: sin `archivo` en una plantilla, la tarjeta sigue con
«La quiero» (formulario de encargo).

## 1. Supabase (archivos)

1. Crea un proyecto en supabase.com (región UE, p. ej. Frankfurt).
2. Storage → New bucket → nombre `plantillas`, **Public bucket desactivado**.
3. Sube los ZIP por carpetas: `nucleo/nucleo-1.0.zip`, `lanza/lanza-1.0.zip`…
   Para publicar una versión nueva, sube otro nombre (`nucleo-1.1.zip`) y cambia `archivo`.
4. Project Settings → API: copia la **Project URL** y la clave **service_role** (secreta).

## 2. Resend (correo)

1. Domains → añade `auredstudio.es` y crea los registros DNS que pide (SPF, DKIM).
2. API Keys → crea una con permiso «Sending access».

## 3. Stripe (pagos)

1. Developers → API keys: clave secreta (`sk_…`). Para empezar, usa el **modo de prueba** (`sk_test_…`).
2. Developers → Webhooks → Add endpoint: `https://auredstudio.es/api/stripe-webhook`, eventos
   `checkout.session.completed` y `checkout.session.async_payment_succeeded`. Copia el **Signing secret** (`whsec_…`).
3. IVA (decidir con el asesor):
   - Sin más configuración se cobra el precio **con el 21 % incluido** (p. ej. Núcleo: 71,39 €).
   - Si creáis un tipo impositivo en Stripe (Product catalog → Tax rates, 21 % «exclusive»), poned su id en
     `STRIPE_TAX_RATE_ID` y Stripe mostrará el IVA desglosado.
   - Ojo: en ventas digitales a particulares de otros países de la UE el IVA es el del país del comprador (OSS).
4. Opcional: `STRIPE_FACTURAS=1` para que Stripe emita factura de cada compra (tiene coste en Stripe).

## 4. Variables en Netlify

Project configuration → Environment variables (ámbito «Functions»):

| Variable | Valor |
| --- | --- |
| `STRIPE_SECRET_KEY` | `sk_…`, o restringida `rk_…` con «Checkout Sessions: Write». También la usa «€ Cobros» del panel |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` |
| `STRIPE_TAX_RATE_ID` | opcional, `txr_…` |
| `STRIPE_FACTURAS` | opcional, `1` |
| `SUPABASE_URL` | `https://<proyecto>.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | clave service_role |
| `SUPABASE_BUCKET` | opcional, por defecto `plantillas` |
| `RESEND_API_KEY` | `re_…` |
| `RESEND_FROM` | `Aured Studio <tienda@auredstudio.es>` |
| `RESEND_REPLY_TO` | opcional, p. ej. `hola@auredstudio.es` |
| `DESCARGA_HORAS` | opcional, por defecto `72` |

## 5. Activar una plantilla

En `assets/js/data.js`, añade `archivo` a la plantilla: `archivo: "nucleo/nucleo-1.0.zip"`.
Aparecerán los botones **Comprar** y **Te la instalamos**.

## 6. Probar

Con claves de prueba, compra con la tarjeta `4242 4242 4242 4242` (cualquier fecha futura y CVC).
Comprueba: llega el correo, el enlace descarga el ZIP, y la compra aparece en el panel → «€ Cobros».
Si el correo no llega: Netlify → Logs → Functions → `stripe-webhook`, y Stripe → Webhooks → intentos.

## Pendiente legal (asesor)

- Texto de renuncia al desistimiento en contenido digital (ahora se muestra en el botón de pago de Stripe).
- Condiciones de venta y política de privacidad: añadir Stripe, Supabase y Resend como encargados del tratamiento.
