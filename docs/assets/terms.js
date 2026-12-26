import { glossary } from "./glossary.js"

const article = document.querySelector("article.md-typeset")
const lang = document.documentElement.lang
const terms = Object.keys(glossary).filter(key => glossary[key][lang])
const token = new RegExp("(?<![\\p{L}\\p{N}_])(" + terms.sort((a,b) => b.length-a.length)
  .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![\\p{L}\\p{N}_])", "gu")

if (article) {
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) {
    const node = walker.currentNode
    if (!node.parentElement.closest("a, pre, button, h1, h2, h3, h4, .zz-topics, .md-clipboard")) nodes.push(node)
  }
  const seen = new Set()
  const tip = document.createElement("div")
  tip.className = "zz-tip"
  tip.id = "zz-definition"
  tip.setAttribute("role", "tooltip")
  tip.hidden = true
  document.body.append(tip)
  let current, pinned
  function close() {
    current?.removeAttribute("aria-describedby")
    current = pinned = null
    tip.hidden = true
  }
  function show(button) {
    if (current !== button) close()
    current = button
    tip.textContent = glossary[button.textContent][lang]
    tip.hidden = false
    button.setAttribute("aria-describedby", tip.id)
    const r = button.getBoundingClientRect()
    const left = Math.max(8, Math.min(r.left, innerWidth - tip.offsetWidth - 8))
    const y = r.top - tip.offsetHeight - 8
    tip.style.left = left + "px"
    tip.style.top = (y >= 64 ? y : r.bottom + 8) + "px"
  }
  for (const node of nodes) {
    const parts = node.data.split(token)
    if (parts.length === 1) continue
    node.replaceWith(...parts.map((word, i) => {
      if (!(i % 2) || seen.has(word)) return word
      if (["Table", "Таблица"].includes(word) && !node.parentElement.closest(".zz-meta")) return word
      if (["Аргументы", "Остановка", "Max args", "Stops"].includes(word)
          && !node.parentElement.closest("th, .zz-meta")) return word
      seen.add(word)
      const button = document.createElement("button")
      button.type = "button"
      button.className = "zz-term"
      button.textContent = word
      button.addEventListener("pointerenter", e => {
        if (e.pointerType === "mouse" && !pinned) show(button)
      })
      button.addEventListener("pointerleave", () => {
        if (current === button && !pinned && document.activeElement !== button) close()
      })
      button.addEventListener("focus", () => show(button))
      button.addEventListener("blur", () => { if (current === button) close() })
      button.addEventListener("click", () => {
        if (pinned === button) return close()
        show(button)
        pinned = button
      })
      return button
    }))
  }
  document.addEventListener("pointerdown", e => { if (e.target !== current && e.target !== tip) close() })
  document.addEventListener("keydown", e => { if (e.key === "Escape") close() })
  window.addEventListener("resize", close)
  window.addEventListener("scroll", close, true)
}
