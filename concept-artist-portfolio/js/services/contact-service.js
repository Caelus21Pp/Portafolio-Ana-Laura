/**
 * Adaptador de Web3Forms.
 * La Access Key de Web3Forms está diseñada para usarse desde el navegador.
 * No es una contraseña ni una clave privada; no coloques aquí secretos propios.
 */
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'c0f9cfb7-5112-4981-a759-b717b7ab0d0b';

export async function sendContactMessage(form) {
  const formData = new FormData(form);
  formData.set('access_key', WEB3FORMS_ACCESS_KEY);
  formData.set('subject', `Portafolio | ${formData.get('topic') || 'Consulta general'}`);
  formData.set('from_name', 'Formulario de contacto del portafolio');

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' }
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error('El servicio devolvió una respuesta que no se pudo interpretar.');
  }

  if (!response.ok || result.success !== true) {
    throw new Error(result.message || 'No se pudo enviar el mensaje. Inténtalo nuevamente.');
  }
  return result;
}
