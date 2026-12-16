# EcoReto Perú ♻️

Juego web educativo para aprender a separar residuos de acuerdo con el código de colores municipal de la NTP 900.058:2019.

## Cómo ejecutar
1. Descarga y descomprime el archivo ZIP.
2. Abre la carpeta `ecoreto-peru`.
3. Haz doble clic en `index.html`.
4. Se abrirá en tu navegador. No necesitas instalar nada.

## Archivos
- `index.html`: estructura y contenido.
- `css/estilos.css`: diseño adaptable.
- `js/juego.js`: preguntas, respuestas, puntaje y récord local.
- `idea.md`: idea inicial.
- `requisitos.md`: alcance y requisitos.
- `plan.md`: plan de desarrollo.
- `pruebas.md`: casos de prueba.

## Reglas
Hay 12 retos. Cada respuesta correcta suma 10 puntos. El máximo es 120. El mejor puntaje se guarda en el navegador del dispositivo usando localStorage.

## Categorías municipales representadas
- Verde: aprovechables.
- Negro: no aprovechables.
- Marrón: orgánicos.
- Rojo: peligrosos.

**Nota:** la separación y recolección puede tener instrucciones complementarias según la municipalidad. Para residuos peligrosos, se recomienda mantenerlos separados y acudir a puntos de acopio adecuados.

## Publicación
El proyecto es estático y puede publicarse con GitHub Pages:
1. Crear un repositorio público en GitHub.
2. Subir el contenido de esta carpeta (no el ZIP).
3. En el repositorio, entrar a Settings → Pages.
4. En Build and deployment, elegir Deploy from a branch, seleccionar `main` y `/ (root)`, y guardar.
5. Esperar la publicación y abrir el enlace que GitHub Pages indique.

## Fuentes consultadas
- INACAL. (2019). *NTP 900.058:2019. Gestión de residuos. Código de colores para el almacenamiento de residuos sólidos* (2.ª ed.). https://servicios.inacal.gob.pe/cidalerta/biblioteca-detalle.aspx?id=28586
- Ministerio del Ambiente. (s. f.). *Norma Técnica Peruana de Colores NTP 900.058-2019*. https://www.minam.gob.pe/gestion-de-residuos-solidos/norma-tecnica-peruana-de-colores-ntp-900-058-2019/
- Instituto Nacional de Calidad. (2021, 6 de abril). *Uso de norma técnica de código de colores permitirá segregación responsable de los residuos sólidos domiciliarios*. https://www.gob.pe/institucion/inacal/noticias/396632-inacal-uso-de-norma-tecnica-de-codigo-de-colores-permitira-segregacion-responsable-de-los-residuos-solidos-domiciliarios
