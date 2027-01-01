import type { PageFrame, PageFrameProps } from "../quartz/components/frames/types"
import { siteBasePath } from "../quartz/util/basePath"
import { pathToRoot } from "../quartz/util/path"

export const EditorialFrame: PageFrame = {
  name: "editorial",
  slots: ["header", "beforeBody"],
  render({ componentData, header, beforeBody, pageBody: Content }: PageFrameProps) {
    const { cfg, ctx, fileData } = componentData
    const root =
      fileData.slug === "404"
        ? `${siteBasePath(ctx.argv, cfg.baseUrl)}/`
        : `${pathToRoot(fileData.slug!)}/`

    return (
      <>
        <a class="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <header class="site-header">
          <a class="site-name" href={root}>
            {cfg.pageTitle}
          </a>
          <button
            class="search-button"
            type="button"
            aria-haspopup="dialog"
            aria-keyshortcuts="Control+k Meta+k"
            hidden
          >
            Buscar dudas
          </button>
          {header.map((Component) => (
            <Component {...componentData} />
          ))}
        </header>
        <main id="contenido" class="center" tabIndex={-1}>
          <div class="popover-hint">
            {beforeBody.map((Component) => (
              <Component {...componentData} />
            ))}
          </div>
          <Content {...componentData} />
        </main>
        <dialog class="site-search" aria-labelledby="search-title" data-root={root}>
          <form method="dialog" class="search-heading">
            <h2 id="search-title">Buscar dudas</h2>
            <button type="submit">Cerrar</button>
          </form>
          <label for="search-query">Palabras de búsqueda</label>
          <input id="search-query" type="search" autocomplete="off" autofocus />
          <p class="search-status" role="status" aria-atomic="true" />
          <ul class="search-results" />
        </dialog>
        <script type="module" src={`${root}static/scripts/wiki-search.js`} />
      </>
    )
  },
}
