interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const SERVICES: Record<string, string> = {
  website: 'Website Development',
  seo: 'SEO & Local Visibility',
  marketing: 'Digital Marketing',
  care: 'Website Care',
  unsure: 'Not sure yet',
};
const LIMITS = { name: 100, email: 160, business: 140, service: 20, details: 4000 } as const;
const MAX_BODY_BYTES = 32_000;
const MIN_FILL_MS = 3_000;

const configured = (env: Env) => Boolean(env.RESEND_API_KEY && env.CONTACT_TO_EMAIL && env.CONTACT_FROM_EMAIL);

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

/** Visitors without JavaScript get a readable page instead of raw JSON. */
const page = (lang: 'en' | 'hu', ok: boolean, status: number) => {
  const t = {
    en: { sent: 'Your enquiry has been sent. Thank you.', failed: 'Your message has not been sent.', back: 'Back to the contact page' },
    hu: { sent: 'A megkeresésedet elküldtük. Köszönjük.', failed: 'Az üzeneted nem ment el.', back: 'Vissza a kapcsolat oldalra' },
  }[lang];
  const message = ok ? t.sent : t.failed;
  return new Response(
    `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>EA Agency</title><h1>${message}</h1><p><a href="/${lang}/contact/">${t.back}</a></p></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );
};

/** Lets the form tell visitors up front whether delivery is set up. */
export const onRequestGet = async ({ env }: { env: Env }): Promise<Response> => json({ configured: configured(env) });

export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  let lang: 'en' | 'hu' = 'en';
  const reply = (ok: boolean, status: number, code?: string) =>
    wantsJson ? json(ok ? { ok } : { ok, code }, status) : page(lang, ok, status);

  // Only accept posts coming from our own pages.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply(false, 403, 'origin');

  // Read a bounded body before parsing it.
  const body = await request.arrayBuffer().catch(() => null);
  if (!body || body.byteLength > MAX_BODY_BYTES) return reply(false, 400, 'invalid');
  const form = await new Response(body, { headers: { 'content-type': request.headers.get('content-type') ?? '' } })
    .formData()
    .catch(() => null);
  if (!form) return reply(false, 400, 'invalid');

  const read = (key: string) => String(form.get(key) ?? '').trim();
  if (read('lang') === 'hu') lang = 'hu';

  // Spam checks never claim success, so a real visitor is never misled.
  if (read('hp_check')) return reply(false, 400, 'invalid');
  const elapsed = read('elapsed');
  if (elapsed && Number(elapsed) < MIN_FILL_MS) return reply(false, 429, 'too_fast');

  const values = { name: read('name'), email: read('email'), business: read('business'), service: read('service'), details: read('details') };
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = values[key as keyof typeof LIMITS];
    if (!value || value.length > max) return reply(false, 400, 'invalid');
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(values.email)) return reply(false, 400, 'invalid');
  if (!Object.hasOwn(SERVICES, values.service)) return reply(false, 400, 'invalid');
  if ((values.details.match(/https?:\/\//gi)?.length ?? 0) > 3) return reply(false, 400, 'invalid');

  if (!configured(env)) return reply(false, 503, 'not_configured');

  const oneLine = (value: string) => value.replace(/\s+/g, ' ');
  const delivery = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: values.email,
      subject: `New EA Agency enquiry: ${oneLine(values.business)}`,
      text: [
        `Name: ${oneLine(values.name)}`,
        `Email: ${values.email}`,
        `Business: ${oneLine(values.business)}`,
        `Service: ${SERVICES[values.service]}`,
        `Page language: ${lang}`,
        '',
        'Project details:',
        values.details,
      ].join('\n'),
    }),
  }).catch(() => null);

  return delivery?.ok ? reply(true, 200) : reply(false, 502, 'delivery');
};
