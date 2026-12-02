import {mountLayout} from '../components/layout.js';
import {initMotion} from '../components/motion.js';
import {getProfile} from '../services/profile-service.js';
import {sendContactMessage} from '../services/contact-service.js';

mountLayout('Contacto');
initMotion();

getProfile().then(profile => {
  const email = document.querySelector('[data-email]');
  email.textContent = profile.email;
  email.href = `mailto:${profile.email}`;
  document.querySelector('[data-socials]').innerHTML = profile.socials
    .map(social => `<a href="${social.url}" target="_blank" rel="noopener noreferrer">${social.label} ↗</a>`)
    .join('');
}).catch(console.error);

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
const submitButton = document.querySelector('[data-submit]');
const submitLabel = document.querySelector('[data-submit-label]');

function showStatus(message, type) {
  status.textContent = message;
  status.dataset.state = type;
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  status.textContent = '';

  if (!form.reportValidity()) return;

  // hCaptcha inserts its verification token into this textarea when completed.
  const captchaToken = form.querySelector('textarea[name="h-captcha-response"]')?.value;
  if (!captchaToken) {
    showStatus('Completa la verificación hCaptcha antes de enviar el mensaje.', 'error');
    return;
  }

  submitButton.disabled = true;
  submitLabel.textContent = 'Enviando...';
  submitButton.setAttribute('aria-busy', 'true');

  try {
    await sendContactMessage(form);
    showStatus('¡Mensaje enviado! Gracias por escribirme. Te responderé lo antes posible.', 'success');
    form.reset();
    // Reset the hCaptcha widget if its client library is available.
    if (window.hcaptcha?.reset) window.hcaptcha.reset();
  } catch (error) {
    showStatus(error.message || 'Ocurrió un error al enviar. Revisa tu conexión e inténtalo de nuevo.', 'error');
  } finally {
    submitButton.disabled = false;
    submitLabel.textContent = 'Enviar mensaje';
    submitButton.removeAttribute('aria-busy');
  }
});
