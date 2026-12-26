const form = document.querySelector<HTMLFormElement>('#contact-form');

if (form) {
  const text = JSON.parse(form.dataset.messages ?? '{}') as Record<string, string>;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const status = form.querySelector<HTMLElement>('#form-status')!;
  const notice = form.querySelector<HTMLElement>('#form-unavailable')!;
  const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[required]'));
  const startedAt = Date.now();
  form.noValidate = true; // errors are shown inline, in the page's language

  const preset = new URLSearchParams(location.search).get('service');
  const select = form.elements.namedItem('service') as HTMLSelectElement;
  if (preset && Array.from(select.options).some((o) => o.value === preset)) select.value = preset;

  // Ask the server whether email delivery is set up. No answer counts as "no".
  const showAvailability = (available: boolean) => {
    notice.hidden = available;
    button.disabled = !available;
  };
  button.disabled = true;
  fetch('/api/contact', { headers: { accept: 'application/json' } })
    .then((r) => (r.ok ? r.json() : { configured: false }))
    .then((r) => showAvailability(r.configured === true))
    .catch(() => showAvailability(false));

  const check = (field: (typeof fields)[number]) => {
    const value = field.value.trim();
    let error = '';
    if (!value) error = text.required;
    else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = text.email;
    field.setAttribute('aria-invalid', String(Boolean(error)));
    form.querySelector(`#e-${field.name}`)!.textContent = error;
    return !error;
  };
  fields.forEach((field) => field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') check(field);
  }));

  const report = (message: string, kind: 'success' | 'error' | '') => {
    status.textContent = message;
    status.dataset.kind = kind;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const invalid = fields.filter((field) => !check(field));
    if (invalid.length) {
      report(text.summary, 'error');
      invalid[0].focus();
      return;
    }
    const data = new FormData(form);
    data.set('elapsed', String(Date.now() - startedAt));
    button.disabled = true;
    button.textContent = text.sending;
    report('', '');
    try {
      const response = await fetch('/api/contact', { method: 'POST', body: data, headers: { accept: 'application/json' } });
      const result = await response.json().catch(() => ({ ok: false }));
      if (response.ok && result.ok === true) {
        form.reset();
        report(text.sent, 'success');
      } else if (response.status === 503) {
        notice.hidden = false;
        report(text.failed, 'error');
      } else {
        report(response.status === 429 ? text.tooMany : response.status === 400 ? text.invalid : text.failed, 'error');
      }
    } catch {
      report(text.failed, 'error');
    } finally {
      button.disabled = false;
      button.textContent = text.send;
    }
  });
}
