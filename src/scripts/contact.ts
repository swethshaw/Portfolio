// The contact form. It shows "sent" only when the mail service answers with success; every other outcome says
// plainly that nothing was delivered and offers another way. The visitor's text is kept on failure.
import { looksAutomated, validate, type Message } from '../lib/contact.ts';

const ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const FALLBACK = 'Your message was not sent. Please try again, or message me on LinkedIn.';
const form = document.querySelector<HTMLFormElement>('form[data-contact]');

if (form) {
  const service = JSON.parse(form.dataset.service!) as { publicKey: string; serviceId: string; templateId: string };
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const result = form.querySelector<HTMLElement>('[data-result]')!;
  const started = Date.now();
  const fields = ['name', 'email', 'message'] as const;
  const input = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
  const read = (): Message => ({ name: input('name').value, email: input('email').value, message: input('message').value });
  let sending = false, tried = false;

  const say = (text: string, state: string) => { result.textContent = text; result.dataset.state = state; };

  function showErrors() {
    const errors = validate(read());
    for (const f of fields) {
      const note = form!.querySelector<HTMLElement>(`[data-error="${f}"]`)!;
      note.textContent = errors[f] ?? '';
      note.hidden = !errors[f];
      input(f).setAttribute('aria-invalid', String(!!errors[f]));
    }
    return fields.find((f) => errors[f]);
  }
  // Errors appear on the first attempt, then clear as each one is fixed.
  form.addEventListener('input', () => { if (tried) showErrors(); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    tried = true;
    const firstError = showErrors();
    if (firstError) { input(firstError).focus(); say('', ''); return; }
    if (looksAutomated(input('website').value, (Date.now() - started) / 1000)) { say(FALLBACK, 'failed'); return; }

    sending = true;
    submit.setAttribute('aria-disabled', 'true'); // not `disabled`, which would drop keyboard focus
    submit.textContent = 'Sending…';
    say('', '');
    try {
      const { name, email, message } = read();
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: service.serviceId, template_id: service.templateId, user_id: service.publicKey, template_params: { user_name: name.trim(), user_email: email.trim(), message: message.trim() } }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      tried = false;
      say('Thank you. Your message has been sent.', 'sent');
    } catch {
      say(FALLBACK, 'failed');
    } finally {
      sending = false;
      submit.removeAttribute('aria-disabled');
      submit.textContent = 'Send message';
    }
  });
}
