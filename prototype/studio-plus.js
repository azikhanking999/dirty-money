/* Dirty Money additions on top of the studio: garment facts in the bar, colour themes, a quick start on the empty stage.
   The studio redraws parts of itself, so everything here is put back whenever it goes missing. */
(function () {
  const sku = (new URLSearchParams(location.search).get("sku") || "RT0080").toUpperCase();
  const item = (typeof TS_ITEMS !== "undefined" ? TS_ITEMS : []).find(i => i.k.toUpperCase() === sku);
  const price = (typeof DM_PRICE !== "undefined" ? DM_PRICE : {})[sku] || (item && item.p);
  const root = document.getElementById("studio");
  const el = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; };
  const theme = () => document.documentElement.dataset.theme;
  const ICON = {
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 16V4m0 0-5 5m5-5 5 5M4 20h16"/></svg>',
    text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 6V4h14v2M12 4v16m-3 0h6"/></svg>',
    art: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/></svg>'
  };
  function apply() {
    const top = root.querySelector(".ls-top"); if (!top) return;
    /* garment name, fabric weight and price beside the logo */
    if (item && !top.querySelector(".dm-spec")) {
      top.querySelector(".ls-logo").after(el("div", "dm-spec",
        `<a href="item.html?s=${item.s}" title="Back to the garment page">${item.n}</a>${item.gsm ? `<b>${item.gsm}<small>gsm</small></b>` : ""}${price ? `<span>From $${price}</span>` : ""}`));
    }
    /* colour themes */
    const right = top.querySelector(".ls-top__right");
    if (right && !right.querySelector(".dm-dots")) {
      right.prepend(el("div", "dm-dots", [["light", "Cream"], ["dark", "Black"], ["red", "Red"]].map(([k, n]) =>
        `<button type="button" data-set-theme="${k}" aria-label="${n} theme" title="${n}" aria-pressed="${theme() === k}"></button>`).join("")));
    }
    /* product card: the facts that matter, and a link back to the garment list */
    const prod = root.querySelector(".ls-prod");
    if (prod) {
      const link = prod.querySelector(".ls-link");
      if (link && link.textContent !== "Change garment") { link.setAttribute("href", "custom.html"); link.textContent = "Change garment"; }
      if (item && !prod.parentElement.querySelector(".dm-facts")) {
        prod.after(el("dl", "dm-facts", [["Weight", item.gsm ? item.gsm + " gsm" : ""], ["Fabric", item.fb], ["Sizes", (item.sz || []).join(", ")], ["Price", price ? `From $${price} with one print` : ""]]
          .filter(r => r[1]).map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")));
      }
    }
    /* quick start: three ways to begin, shown while the garment is still empty */
    const stage = root.querySelector(".ls-stage"), status = root.querySelector(".ls-status");
    if (stage) {
      let start = stage.querySelector(".dm-start");
      if (!start) {
        start = el("div", "dm-start", `<span>Start here</span>` + [["upload", "Upload your art"], ["text", "Add text"], ["art", "Pick from the library"]]
          .map(([k, n]) => `<button type="button" data-go="${k}">${ICON[k]}<b>${n}</b></button>`).join(""));
        start.onclick = e => { const b = e.target.closest("[data-go]"); const rail = b && root.querySelector(`.ls-rail [data-panel="${b.dataset.go}"]`); if (rail) rail.click(); };
        stage.appendChild(start);
      }
      const empty = !!status && /^Add text or art to start/.test(status.textContent.trim());
      if (start.hidden === empty) start.hidden = !empty;
    }
  }
  let queued = false;
  new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; apply(); }); }).observe(root, { childList: true, subtree: true, characterData: true });
  apply();
})();
