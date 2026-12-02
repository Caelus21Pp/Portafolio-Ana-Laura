# Portafolio de Concept Artist — plantilla inicial

Proyecto multipágina en HTML, CSS y JavaScript Vanilla. Incluye datos JSON de ejemplo y servicios preparados para sustituir la lectura local por endpoints API.

## Ejecutar localmente
Los módulos ES y `fetch()` de JSON requieren servir el proyecto mediante un servidor local (no abrir `index.html` directamente con `file://`).
Por ejemplo, desde esta carpeta:
- `python -m http.server 8000`
- Abrir `http://localhost:8000`

## Personalización obligatoria
1. Reemplaza `Tu nombre`, la biografía, correo y redes en `data/profile.json`.
2. Reemplaza los SVG `assets/images/placeholder-*.svg` con tus ilustraciones, diseños de personajes y renders 3D. Actualiza las rutas en `data/projects.json`.
3. Coloca el archivo de fuente Coffee Normal en `assets/fonts/coffee-normal.ttf`. Debes tener permiso/licencia para usar el archivo de fuente. Mientras no se agregue, se mostrará Georgia como alternativa.
4. Ajusta software, año, descripciones y categorías en `data/projects.json`.

## Estructura
- `index.html`: inicio.
- `pages/`: galerías, detalle de proyecto, sobre mí y contacto.
- `css/variables.css`: paleta, tipografías y variables globales.
- `css/global.css`: navegación, tarjetas, footer, animaciones compartidas.
- `css/pages/`: estilos particulares de cada página.
- `js/components/`: header/footer, tarjetas y animaciones reutilizables.
- `js/services/`: acceso a proyectos, perfil y logo (API-ready).
- `js/pages/`: lógica de cada página.
- `data/`: dummy data JSON.

## Identidad visual
- Matcha: #ABBF9B
- Milk: #E6E2D7
- Cream: #E4CDB0
- Caramel: #A2663C
- Coffee: #3F1D0E

Coffee Normal se usa en títulos; Arial/Helvetica es la sans serif provisional para cuerpo y navegación.


## Integración Web3Forms (formulario de contacto)
- `pages/contacto.html`: estructura y campos del formulario, hCaptcha y mensaje accesible de estado.
- `js/pages/contact.js`: validación del formulario, comprobación del token hCaptcha y estados de envío.
- `js/services/contact-service.js`: adaptador reutilizable que envía los datos a `https://api.web3forms.com/submit`.
- `css/pages/contact.css`: estilos responsive del formulario.

La Access Key entregada está incluida en `js/services/contact-service.js`. Web3Forms indica que esta clave puede estar en el código cliente. No es una contraseña privada.

### Activación necesaria en el panel Web3Forms
1. Entra a https://app.web3forms.com/ y abre el formulario asociado a la Access Key.
2. En la configuración de protección contra spam, selecciona y activa **hCaptcha**. La integración del sitio por sí sola no activa el requisito en el panel.
3. Confirma que el correo destinatario esté verificado y que el dominio publicado sea el que usarás.
4. Publica el sitio en HTTPS y prueba un envío real.

El plan gratuito incluye hCaptcha, protección avanzada contra spam y hasta 250 envíos mensuales según la página de precios consultada. reCAPTCHA y Cloudflare Turnstile son funciones Pro.
