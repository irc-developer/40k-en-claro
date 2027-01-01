const button = document.querySelector(".site-header .search-button")
const dialog = document.querySelector(".site-search")
const input = dialog.querySelector("#search-query")
const status = dialog.querySelector(".search-status")
const results = dialog.querySelector(".search-results")
const siteRoot = new URL(dialog.dataset.root, document.baseURI)
const maxResults = 12

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
}

// Reuse the Quartz content index. It contains only pages emitted by the build.
const pages = fetchData.then((index) =>
  Object.values(index).map((page) => ({
    ...page,
    searchableTitle: normalize(page.title),
    searchableText: normalize([page.title, ...(page.tags ?? []), page.content ?? ""].join(" ")),
  })),
)

function resultLink(page) {
  const path = page.slug.split("/").map(encodeURIComponent).join("/")
  const href = path === "index" ? "" : path.replace(/\/index$/, "/")
  const link = document.createElement("a")
  link.href = new URL(href, siteRoot)
  link.textContent = page.title
  const item = document.createElement("li")
  item.append(link)
  return item
}

async function updateResults() {
  const query = input.value
  const terms = normalize(query).match(/[\p{L}\p{N}]+/gu) ?? []
  results.replaceChildren()
  status.textContent = ""
  if (!terms.length) return

  const entries = await pages
  if (input.value !== query) return
  const matches = entries
    .filter((page) => terms.every((term) => page.searchableText.includes(term)))
    .map((page) => ({
      page,
      score: terms.filter((term) => page.searchableTitle.includes(term)).length,
    }))
    .sort(
      (first, second) =>
        second.score - first.score || first.page.title.localeCompare(second.page.title, "es"),
    )

  results.replaceChildren(...matches.slice(0, maxResults).map(({ page }) => resultLink(page)))
  const count = matches.length
  if (entries.length === 0) {
    status.textContent = "No se pudo cargar el índice de búsqueda."
  } else if (count === 0) {
    status.textContent = "Sin resultados."
  } else if (count > maxResults) {
    status.textContent = `Se muestran ${maxResults} de ${count} resultados. Afina la búsqueda para ver más.`
  } else {
    status.textContent = count === 1 ? "1 resultado." : `${count} resultados.`
  }
}

button.addEventListener("click", () => dialog.showModal())
dialog.addEventListener("close", () => button.focus())
dialog.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return
  event.preventDefault()
  dialog.close()
})
input.addEventListener("input", updateResults)
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.isComposing) results.querySelector("a")?.focus()
})
document.addEventListener("keydown", (event) => {
  if (
    event.key.toLowerCase() !== "k" ||
    !(event.ctrlKey || event.metaKey) ||
    event.altKey ||
    event.shiftKey
  )
    return
  event.preventDefault()
  if (!dialog.open) dialog.showModal()
})

button.hidden = false
