# Portafolio de Concept Artist — plantilla inicial

Proyecto multipágina en HTML, CSS y JavaScript Vanilla. Incluye datos JSON de ejemplo y servicios preparados para sustituir la lectura local por endpoints API.

## Ejecutar localmente
Los módulos ES y `fetch()` de JSON requieren servir el proyecto mediante un servidor local (no abrir `index.html` directamente con `file://`).
Por ejemplo, desde esta carpeta:
- `python -m http.server 8000`
- Abrir `http://localhost:8000`

## Personalización obligatoria
1. Reemplaza `AnaLauraPimientaPerez`, la biografía, correo y redes en `data/profile.json`.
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
