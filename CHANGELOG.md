## Vista previa local de Marketing Analytics

- Portada en español con cuatro proyectos destacados, CV y experiencia profesional.
- Caso interactivo de búsqueda paga y formatos publicitarios. Los agregados de src/data/marketing.json provienen de paid_performance.csv y creative_performance.csv del pipeline local. Los archivos de public/marketing son copias para descarga.
- E-commerce resume los datos del CV. No se publican repositorios privados.
- Para reproducir la instalación con el lockfile actual, usar npm ci --legacy-peer-deps y npm start. Comprobar la compilación con npm run build.

# Registro de Cambios (Changelog)

Historial de modificaciones recientes realizadas en el portfolio.

## [2026-07-01]

### Añadido
* **Nuevo Proyecto:** Se agregó el proyecto `Financial ETL & Valuation Dashboard` a la base de datos de proyectos (`src/data/projects.js`).
* **Galería de Fútbol:** Se agregaron 3 capturas de pantalla de la plataforma `futbol-analytics` (`public/images/futbol-analytics-*.png`) y se configuró su galería correspondiente en los datos del proyecto.
* **Capturas de ETL Financiero:** Se guardaron localmente 2 capturas reales de la interfaz del dashboard financiero (`public/images/financial-etl-*.png`).
* **Claves de Traducción:** Se agregaron las traducciones correspondientes para los nuevos enlaces en español e inglés en `src/data/translations.js`.

### Modificado
* **Detalle de Proyectos (`src/pages/ProjectDetail.jsx`):**
  * Se implementaron los botones dinámicos **Demo en Vivo (Live Demo)** y **Repositorio (Repository)** que redirigen a los enlaces correspondientes si el proyecto cuenta con estas propiedades.
  * Se modificó la cuadrícula de imágenes para aplicar una relación de aspecto de video (`aspect-video w-full`) con ajuste `object-cover` en la imagen, haciendo que la galería sea 100% responsiva y complete perfectamente su recuadro en todas las pantallas.
* **Traducción del ETL Financiero:** Se tradujeron al español el subtítulo, descripción y logros clave de `financial-etl` en `src/data/projects.js`.
* **Inversión de Galería:** Se configuró la captura general del Dashboard de yfinance como la primera imagen a mostrar, y los gráficos de rentabilidad/solvencia como la segunda.
