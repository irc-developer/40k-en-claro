# 40K en claro

Wiki de consulta sobre dudas y casos de reglas de Warhammer 40.000. El sitio se genera con [Quartz 5.6.0](https://github.com/jackyzha0/quartz/releases/tag/v5.6.0) a partir de notas Markdown compatibles con Obsidian.

## Compilar y previsualizar

Con Node.js 24 y npm 10.9.2 o posterior, ejecuta desde la raíz del proyecto.

```sh
npm ci
npm run build
npm run preview
```

La compilación pública queda en `public/`. La vista previa se abre en [localhost:8080/40k-en-claro/](http://localhost:8080/40k-en-claro/).

Si tienes una muestra editorial en una carpeta local `preview/`, puedes verla con `npm run preview:example`. Detén la otra vista previa antes de abrirla en la misma dirección. Esta carpeta se mantiene fuera de Git y su compilación queda en `.quartz/preview/`.

## Redactar en Obsidian

1. Abre la raíz del repositorio como bóveda. Si usas el complemento integrado **Plantillas**, configura `templates/` como carpeta de plantillas.
2. Crea la ficha en `content/dudas/` con un nombre de archivo breve, en minúsculas y con guiones. Usa [la plantilla](templates/ficha.md) y escribe la pregunta completa en `title`. Quartz genera el encabezado principal a partir de ese campo.
3. Rellena el estado, la fecha de revisión y la respuesta breve. Añade después la situación, la explicación y las referencias. Conserva las secciones ES y EN que tengan fuentes y mantén el enlace al índice al final. Puedes usar `[Ir a las referencias](#referencias)` para ir directamente a las fuentes.
4. Una vez aprobada para publicación, cambia a `publish: true` y `draft: false`. Añade el enlace bajo el tema correspondiente en `content/index.md`. Desde ese índice, un enlace puede escribirse como `[Pregunta](dudas/nombre-de-ficha.md)`.

El flujo de publicación lee `content/`. Quartz exige `publish: true` en las notas, filtra los borradores y solo copia adjuntos referenciados por las páginas publicadas. `templates/` y `preview/` están fuera de la raíz de entrada. Guarda el corpus privado fuera de este repositorio.

## Preparar GitHub Pages

La URL prevista es `https://irc-developer.github.io/40k-en-claro/`, según el remoto `origin`. Si cambia el destino, ajusta `configuration.baseUrl` en `quartz.config.yaml` con el dominio y el prefijo, sin `https://`. Para reproducir la misma ruta en local, ajusta también `--baseDir` en los dos comandos de vista previa de `package.json`.

Cuando se autorice publicar, selecciona **GitHub Actions** como fuente en **Settings → Pages**. Con el flujo en `main`, ejecuta manualmente **Publish 40K en claro to GitHub Pages** en **Actions**. El flujo compila `content/`, sube `public/` como artefacto y lo despliega en el entorno `github-pages`. [Guía de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

La configuración del sitio está en `quartz.config.yaml`, la estructura de página en `site/EditorialFrame.tsx` y los estilos en `quartz/styles/custom.scss`. La búsqueda usa el índice estático de Quartz. Source Sans 3 se sirve desde `quartz/static/fonts/` y su licencia OFL está en esa carpeta. [Configuración de Quartz 5](https://github.com/jackyzha0/quartz/blob/v5.6.0/docs/configuration.md).
