import { t } from './i18n.js';
import { SITE } from './content.js?v=p1215f';

/** Client-side checks before the message opens in WhatsApp. */
export function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const error = document.getElementById('form-error');
  let lastError = null;
  const show = (key, focusEl) => {
    lastError = key;
    error.textContent = t(key);
    error.hidden = false;
    focusEl?.focus();
  };
  document.addEventListener('langchange', () => { if (lastError && !error.hidden) error.textContent = t(lastError); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    error.hidden = true;
    f.email.setCustomValidity(''); 
    if (!f.name.value.trim()) { show('form.error.name', f.name); return; }
    if (!f.email.value.trim() && !f.whatsapp.value.trim()) { show('form.error.contact', f.email); return; }
    if (f.email.value.trim() && !f.email.checkValidity()) { show('form.error.email', f.email); return; }
    if (!f.message.value.trim()) { show('form.error.message', f.message); return; }
    const lines = ['name', 'business', 'need', 'email', 'whatsapp', 'message']
      .map((n) => [n, n === 'need' ? f.need.selectedOptions[0].textContent : f[n].value.trim()])
      .filter(([, v]) => v)
      .map(([n, v]) => `${form.querySelector(`label[for="f-${n}"]`).textContent}: ${v}`);
    window.open(`https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
}
