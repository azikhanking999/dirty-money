/* Shared by the home page, the category pages and the bag and order pages. */
/* category: [slug, name, picture for custom, [[garment, studio code, price with a medium front print]]] */
const CATS = [
  ["t-shirts","T-Shirts","../catalog/RT0080/img/t/Black-flat_front.jpg",[["Boxy oversized tee, 400 gsm","RT0080",54],["Oversized long sleeve, 305 gsm","R00281",64]]],
  ["hoodies","Hoodies","../catalog/RW0016/img/t/Black-flat_front.jpg",[["Heavyweight hoodie, 430 gsm","RW0016",122]]],
  ["sweatshirts","Sweatshirts","../catalog/R00368/img/t/Black-flat_front.jpg",[["Fleeced crewneck, 350 gsm","R00368",95]]],
  ["pants","Pants","img/c-pants.jpg",[["Sweatpants"],["Joggers and casual pants"]]],
  ["denim","Denim","img/c-denim.jpg",[["Jeans"],["Denim shorts"]]],
  ["jackets","Jackets","img/c-jacket.jpg",[["Denim and work jackets"],["Outerwear"]]],
  ["kids","Kids","img/c-kids.jpg",[["Kids tees"],["Kids sets"]]]
];
/* our own pieces: [category, name, price, picture, garment code, colour, colour hex] */
const ITEMS = [
  ["T-Shirts","Veiled Crown Tee, Washed Black",55,"crown-black","RT0080","Washed Black","#1c1b1a"],
  ["Hoodies","Keeper Hoodie",125,"d-serpent-hood","RW0016","Washed Black","#1c1b1a"],
  ["Sweatshirts","Night Moth Crewneck",95,"d-moth-crew","R00368","Washed Black","#1c1b1a"],
  ["Pants","Keeper Sweatpants",85,"d-pants","RK0034","Washed Black","#1c1b1a"],
  ["T-Shirts","Offering Tee",55,"d-hands-tee","RT0080","Washed Black","#1c1b1a"],
  ["Denim","Borrowed Time Jeans",95,"d-denim","MB0036","Washed Black","#1c1b1a"],
  ["Jackets","Offering Jacket",145,"d-jacket","UT0142","Washed Black","#1c1b1a"],
  ["Kids","Borrowed Time Kids Tee",38,"d-kids","R00353","Washed Black","#1c1b1a"],
  ["T-Shirts","Keeper Long Sleeve",65,"d-serpent-long","R00281","Washed Black","#1c1b1a"],
  ["Hoodies","Borrowed Time Hoodie",125,"d-hourglass-hood","RW0016","White","#f1efea"],
  ["T-Shirts","Night Moth Tee",55,"d-moth-tee","RT0080","White","#f1efea"],
  ["T-Shirts","Veiled Crown Tee, White",55,"crown-white","RT0080","White","#f1efea"],
  ["Hoodies","Seraph Hoodie",48,"seraph-back","R00200","Black","#111111"]
];
/* garments listed by hand, outside items.js */
const EXTRA = {"R00200":{"k":"R00200","n":"Streetwear unisex fleece hoodie","g":"Unisex","gsm":"350","fb":"42% cotton, 53% polyester, 5% other fibres","d":"10-17","sz":["S","M","L","XL","2XL"],"chart":{"s":["S","M","L","XL","2XL"],"r":[["Length",["26.8","27.6","28.4","29.1","29.9"],["68","70","72","74","76"]],["Shoulder",["22.4","23.2","24","24.8","25.6"],["57","59","61","63","65"]],["Chest",["22.8","23.6","24.4","25.2","26"],["58","60","62","64","66"]],["Sleeve length",["21.6","22.1","22.4","22.8","23.2"],["55","56","57","58","59"]]]},"views":[["seraph-front","Front view with the crest"]]}};
/* prices.js holds the price worked out from the real costs; the numbers above are only a fallback */
if (typeof DM_PRICE !== "undefined") ITEMS.forEach(i => { if (DM_PRICE[i[4]]) i[2] = DM_PRICE[i[4]]; });
/* when prices.js limits the range, pieces on garments outside it, and empty categories, drop out (never shown to shoppers) */
const US_ONLY = typeof DM_ONLY !== "undefined" && !!DM_ONLY;
if (US_ONLY) {
  for (let n = ITEMS.length - 1; n >= 0; n--) if (!DM_ONLY.codes.includes(ITEMS[n][4]) && !EXTRA[ITEMS[n][4]]) ITEMS.splice(n, 1);
  for (let n = CATS.length - 1; n >= 0; n--) if (!ITEMS.some(i => i[0] === CATS[n][1])) CATS.splice(n, 1);
}
const EMAIL = "hello@yourdomain.com";
/* our design families: a piece belongs to the one its name starts with */
const DESIGNS = ["Seraph", "Veiled Crown", "Keeper", "Night Moth", "Offering", "Borrowed Time"];
/* fabric weight bands: [key, name, from gsm, to gsm, what it is like] */
const WEIGHTS = [["light", "Light", 0, 259, "Thin and cool. Good in the heat or under a jacket."], ["mid", "Midweight", 260, 329, "A heavy tee or a light fleece. Works most of the year."], ["heavy", "Heavyweight", 330, 999, "Thick fleece and the heaviest tees. Hangs boxy and keeps its shape."]];
const SECTIONS = [["collection","Drop Collections"],["custom","Custom Studio"]];
/* each side of the shop has its own home page */
const HOME = { collection: "index.html", custom: "make.html" };
/* sets: any two pieces take SET_OFF off; these pairs are the ones we show */
const SET_OFF = 10;
const SETS = [["Keeper Set","Keeper Hoodie","Keeper Sweatpants"],["Borrowed Time Set","Borrowed Time Hoodie","Borrowed Time Jeans"],["Offering Set","Offering Tee","Offering Jacket"],["Top Layer Set","Veiled Crown Tee, Washed Black","Keeper Long Sleeve"]];
const setCards = category => SETS.map(([name, ...names]) => [name, names.map(n => ITEMS.find(i => i[1] === n))])
  .filter(([, items]) => items.every(Boolean) && (!category || items.some(i => i[0] === category)))
  .map(([name, items]) => { const full = items[0][2] + items[1][2]; return `<article class="card set"><div class="pair">${items.map(i => `<figure><img loading="lazy" decoding="async" src="img/${i[3]}.webp" alt="${i[1]}"></figure>`).join("")}</div><h3>${name}</h3><p>${items.map(i => i[1]).join(" + ")}</p><div class="row up"><span><s>$${full}</s> save $${SET_OFF}</span><span>$${full - SET_OFF}</span></div></article>`; }).join("");
/* the Custom Studio lists every Tapstitch item, so it has two more categories than our drops */
const CUSTOM_CATS = [["t-shirts","T-Shirts & Tops"],["hoodies","Hoodies"],["sweatshirts","Sweatshirts"],["pants","Pants & Shorts"],["denim","Denim"],["jackets","Jackets"],["dresses","Dresses"],["bras","Sports Bras"],["kids","Kids"]].filter(c => typeof DM_ONLY === "undefined" || !DM_ONLY || DM_ONLY.cats.includes(c[0]));
const STUDIO = {"pl0004":"PL0004","r00037":"R00037","r00099":"R00099","r00104":"R00104","r00108":"R00108","r00131":"R00131","r00134":"R00134","r00227":"R00227","r00281":"R00281","r00285":"R00285","r00286":"R00286","r00330":"R00330","r00331":"R00331","r00338":"R00338","r00363":"R00363","r00367":"R00367","r00368":"R00368","rb0003":"RB0003","rc0003":"RC0003","rg0001":"RG0001","rk0034":"RK0034","rq0023":"RQ0023","rt0015":"RT0015","rt0018":"RT0018","rt0022":"RT0022","rt0030":"RT0030","rt0033":"RT0033","rt0034":"RT0034","rt0063":"RT0063","rt0071":"RT0071","rt0076":"RT0076","rt0078":"RT0078","rt0080":"RT0080","rt0086":"RT0086","ru0001":"RU0001","ru0002":"RU0002","ru0003":"RU0003","ru0006":"RU0006","ru0007":"RU0007","ru0008":"RU0008","ru0014":"RU0014","ru0025":"RU0025","ru0034":"RU0034","ru0035":"RU0035","ru0064":"RU0064","ru0066":"RU0066","ru0092":"RU0092","ru0094":"RU0094","ru0118":"RU0118","rw0006":"RW0006","rw0015":"RW0015","rw0016":"RW0016","rw0041":"RW0041","rw0046":"RW0046","rw0055":"RW0055","rw0063":"RW0063","rw0066":"RW0066","ut0042":"UT0042","ut0049":"UT0049","wk0004":"WK0004","wt0050":"WT0050","ww0004":"WW0004"};
/* Tapstitch's own grouping puts jerseys under Denim, so we sort by the item's name */
function customCat(i){
  const n = i.n.toLowerCase().replace(/[-\u200b]/g, " ").trim(), last = n.split(/\s+/).pop();
  if (!n.includes("baby tee") && (i.c === "Kids" || /\b(kids?|toddler|baby|youth)\b/.test(n))) return "kids";
  if (/jacket|vest$|coat$|windbreaker|parka/.test(last)) return "jackets";
  if (/jeans|denim|demin/.test(n)) return "denim";
  if (/hoodie/.test(n)) return "hoodies";
  if (/sweatshirt|sweater|pullover|cardigan|shrug/.test(last)) return "sweatshirts";
  if (/dress|romper|bodysuit|jumpsuit/.test(last)) return "dresses";
  if (last === "bra") return "bras";
  if (/shorts|pants|leggings|joggers|skorts?|skirt/.test(last)) return "pants";
  return "t-shirts";
}
const gsmTag = g => g ? `<span class="gsm"><b>${g}</b> gsm</span>` : "";
const gsmOf = code => { const t = typeof TS_ITEMS === "undefined" ? null : TS_ITEMS.find(x => x.k === code); return t ? t.gsm : EXTRA[code] ? EXTRA[code].gsm : ""; };
const itemUrl = i => "item.html?s=" + encodeURIComponent(i.s);
const priceText = i => i.p ? "From $" + i.p : "Quote on request";
/* item picture, with the model picture wiping in when the pointer is over the card */
function tsCard(i){
  const dots = i.cl.slice(0, 12).map(c => `<i style="background:${c[1]}" title="${c[0]}"></i>`).join("") + (i.cl.length > 12 ? `<b>+${i.cl.length - 12}</b>` : "");
  return `<article class="card rv"><a href="${itemUrl(i)}"><figure class="${i.model ? "swap" : ""}"><img loading="lazy" decoding="async" src="img/ts/${i.s}-a.jpg" alt="${i.n}">${i.model ? `<img loading="lazy" class="model" src="img/ts/${i.s}-b.jpg" alt="${i.n} worn by a model">` : ""}${gsmTag(i.gsm)}</figure>
  <h3>${i.n}</h3></a><div class="row up"><span>${i.k}</span><span>${priceText(i)}</span></div><div class="dots">${dots}</div></article>`;
}
const catUrl = (slug, section = "collection") => section + ".html" + (slug ? "?c=" + slug : "");
function bagCount(){ try { return (JSON.parse(localStorage.getItem("inkfold:cart")) || []).length; } catch (e) { return 0; } }
/* ---------- navigation bar and full-screen menu (after outfit.hellohello.is) ---------- */
const themeDots = () => `<span class="themes" role="group" aria-label="Colour theme">${[["light","Cream"],["dark","Black"],["red","Red"]].map(([k, n]) => `<button type="button" data-set-theme="${k}" aria-label="${n} theme" title="${n}" aria-pressed="${document.documentElement.dataset.theme === k}"></button>`).join("")}</span>`;
/* section: "collection" or "custom" on those pages; slug: the category being shown */
function navHtml(section, slug){
  const row = key => `<a href="${catUrl("", key)}"${slug === "" ? ' aria-current="page"' : ""}>All</a>` +
    (key === "custom" ? CUSTOM_CATS : CATS).map(c => `<a href="${catUrl(c[0], key)}"${c[0] === slug ? ' aria-current="page"' : ""}>${c[1]}</a>`).join("");
  return `<div class="bar">
    <a href="index.html" class="mark">Dirty Money</a>
    <div class="tabs">${SECTIONS.map(([key, label]) => `<a href="${HOME[key]}"${key === section ? ' class="on" aria-current="true"' : ""}>${label}</a>`).join("")}</div>
    <div class="right">${themeDots()}<a href="cart.html">Bag (${bagCount()})</a><button type="button" class="burger" data-menu="" aria-expanded="false" aria-controls="mega"><span>Menu</span><span>Close</span></button></div>
  </div>
  ${section ? `<div class="cats">${row(section)}</div>` : ""}
  <div class="mega" id="mega" data-section="${section || "collection"}" inert>
    <div class="mega-tabs">${SECTIONS.map(([key, label]) => `<button type="button" data-tab="${key}">${label}</button>`).join("")}</div>
    <div class="mega-body">
      ${SECTIONS.map(([key]) => `<ul data-list="${key}">${[["home", "Home"], ["", key === "custom" ? "Everything" : "All pieces"], ...(key === "custom" ? CUSTOM_CATS : CATS)].map((c, i) => `<li style="--i:${i}"><a href="${c[0] === "home" ? HOME[key] : catUrl(c[0], key)}" data-cat="${c[0]}"><span>${c[1]}</span><sup></sup></a></li>`).join("")}</ul>`).join("")}
      <figure><img alt=""><figcaption></figcaption></figure>
    </div>
    <div class="mega-foot">${themeDots()}<a href="orders.html">Orders</a><a href="cart.html">Bag (${bagCount()})</a><span>Made to order. No minimum.</span></div>
  </div>`;
}
/* pictures and counts for the menu; the item list is only fetched the first time the menu opens */
function menuData(done){
  if (typeof TS_ITEMS !== "undefined") return done();
  const s = document.createElement("script"); s.src = "items.js"; s.onload = done; s.onerror = done; document.head.appendChild(s);
}
function menuFill(){
  const items = typeof TS_ITEMS === "undefined" ? [] : TS_ITEMS;
  document.querySelectorAll("#mega [data-list] a").forEach(a => {
    const custom = a.closest("ul").dataset.list === "custom", slug = a.dataset.cat === "home" ? "" : a.dataset.cat;
    const found = custom ? items.filter(i => !slug || customCat(i) === slug) : ITEMS.filter(i => !slug || (CATS.find(c => c[0] === slug) || [])[1] === i[0]);
    a.querySelector("sup").textContent = a.dataset.cat === "home" ? "" : found.length || "";
    if (custom) {
      const pick = found.find(i => i.best && i.model) || found.find(i => i.model) || found[0];
      if (pick) { a.dataset.img = `img/ts/${pick.s}-${pick.model ? "b" : "a"}.jpg`; a.dataset.cap = pick.n; }
    } else if (found[0]) { const pick = found[slug ? 0 : found.length - 1]; a.dataset.img = `img/${pick[3]}.webp`; a.dataset.cap = pick[1]; }
  });
}
function menuPicture(a){
  const fig = document.querySelector("#mega figure"), img = fig.querySelector("img");
  if (!a || !a.dataset.img || img.getAttribute("src") === a.dataset.img) return;
  img.src = a.dataset.img; img.alt = a.dataset.cap; fig.querySelector("figcaption").textContent = a.dataset.cap;
  fig.classList.remove("in"); void fig.offsetWidth; fig.classList.add("in");
}
function menuTab(key){
  const mega = document.getElementById("mega"); mega.dataset.section = key;
  mega.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === key));
  menuData(() => { menuFill(); menuPicture(mega.querySelector(`[data-list="${key}"] a`)); });
}
let menuFrom = null;
function menuSet(open, key, from){
  const nav = document.getElementById("nav"), mega = document.getElementById("mega");
  nav.classList.toggle("open", open); nav.classList.remove("away"); mega.inert = !open;
  document.documentElement.style.overflow = open ? "hidden" : "";
  mega.style.height = open ? (innerHeight - nav.querySelector(".bar").getBoundingClientRect().bottom) + "px" : "";
  nav.querySelectorAll(".bar [data-menu]").forEach(b => b.setAttribute("aria-expanded", open && (!b.dataset.menu || b.dataset.menu === mega.dataset.section)));
  if (open) { menuFrom = from; menuTab(key || mega.dataset.section); nav.querySelectorAll(".bar [data-menu]").forEach(b => b.setAttribute("aria-expanded", !b.dataset.menu || b.dataset.menu === (key || mega.dataset.section))); }
  else if (menuFrom) { menuFrom.focus(); menuFrom = null; }
}
addEventListener("click", e => {
  const b = e.target.closest("#nav [data-menu]"), t = e.target.closest("#nav [data-tab]");
  if (t) { menuTab(t.dataset.tab); document.querySelectorAll("#nav .bar [data-menu]").forEach(x => x.setAttribute("aria-expanded", !x.dataset.menu || x.dataset.menu === t.dataset.tab)); return; }
  if (!b) return;
  const nav = document.getElementById("nav"), mega = document.getElementById("mega");
  const same = nav.classList.contains("open") && (!b.dataset.menu || b.dataset.menu === mega.dataset.section);
  menuSet(!same, b.dataset.menu, b);
});
addEventListener("keydown", e => { if (e.key === "Escape" && document.querySelector("#nav.open")) menuSet(false); });
["pointerover", "focusin"].forEach(type => addEventListener(type, e => { const a = e.target.closest && e.target.closest("#mega [data-list] a"); if (a) menuPicture(a); }));
/* the bar slides away while you read down and returns as soon as you scroll up */
let lastY = 0;
addEventListener("scroll", () => {
  const nav = document.getElementById("nav"); if (!nav || nav.classList.contains("open")) return;
  nav.classList.toggle("away", scrollY > lastY && scrollY > 160); lastY = scrollY;
}, { passive: true });
const cardHtml = i => `<article class="card rv" data-c="${i[0]}"><a href="item.html?d=${ITEMS.indexOf(i)}"><figure><img loading="lazy" decoding="async" src="img/${i[3]}.webp" alt="${i[1]}"><span class="tag up">Demo</span>${gsmTag(gsmOf(i[4]))}<span class="quick up">View piece</span></figure><h3>${i[1]}</h3></a><div class="row up"><span>${i[0]}</span><span>$${i[2]}</span></div></article>`;

/* ---------- footer ---------- */
function footHtml(){
  const col = (title, links) => `<div><h4>${title}</h4>${links.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}</div>`;
  return `<div class="foot-top">
    ${col("Drop Collections", [["Home", HOME.collection], ["All pieces", catUrl("")], ...CATS.map(c => [c[1], catUrl(c[0])])])}
    ${col("Custom Studio", [["Home", HOME.custom], ["Everything", catUrl("", "custom")], ...CUSTOM_CATS.map(c => [c[1], catUrl(c[0], "custom")])])}
    ${col("Help", [["How it works", "make.html#how"], ["Questions", "make.html#faq"], ["My orders", "orders.html"], ["Bag", "cart.html"], ["Email us", "mailto:" + EMAIL]])}
    <div class="about"><h4>Dirty Money</h4><p>Our own designs and your custom pieces, each printed to order. We ship in the USA only for now.</p><p class="up">Draft preview, not a live shop</p>${themeDots()}</div>
  </div><div class="word"><span>Dirty Money</span></div>`;
}

/* ---------- motion: things rise into place the first time they scroll into view ---------- */
document.documentElement.classList.add("js");
const seen = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const counts = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { counts.unobserve(e.target); countUp(e.target); } }));
function countUp(el){
  const text = el.textContent.trim(), sign = text.startsWith("$") ? "$" : "", end = parseInt(text.replace("$", ""), 10), t0 = performance.now();
  if (calm || !end) return;
  (function step(now){ const k = Math.min(1, (now - t0) / 1100); el.textContent = sign + Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
}
/* big headings come up line by line from behind a mask */
function splitLines(){
  document.querySelectorAll(".head h2, .hero h1, .split h1, .spot h2").forEach(h => {
    if (h.dataset.split) return; h.dataset.split = "1";
    h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map((t, n) => `<span class="ln" style="--l:${n}"><span>${t}</span></span>`).join("");
    if (!h.closest(".rv")) h.classList.add("rv", "flat");
  });
}
function reveal(){
  splitLines(); rowArrows();
  document.querySelectorAll(".rv:not(.watched)").forEach((el, n) => { el.classList.add("watched"); el.style.setProperty("--d", (n % 4) * 70 + "ms"); seen.observe(el); });
  /* plain numbers in the stats count up the first time they are seen */
  document.querySelectorAll(".stats b:not(.watched), .weight b:not(.watched)").forEach(b => { b.classList.add("watched"); if (/^\$?\d+$/.test(b.textContent.trim())) counts.observe(b); });
}
/* every page calls this once: bar, footer, motion */
function chrome(section, slug){
  document.getElementById("nav").innerHTML = navHtml(section, slug);
  const foot = document.getElementById("foot"); if (foot) foot.innerHTML = footHtml();
  reveal(); if (document.fonts) document.fonts.ready.then(fit);
}

/* ---------- one of our own pieces goes into the bag (the bag was built for studio designs, so it gets the same shape) ---------- */
async function addPiece(index, size, qty){
  const S = window.InkfoldShop, it = ITEMS[index], id = S.uid("L"), thumbs = "line:" + id + ":thumbs";
  const sizes = {}; sizes[size] = qty;
  await S.put(thumbs, JSON.stringify([{ svg: `<img src="img/${it[3]}.webp" alt="" style="width:100%;height:100%;object-fit:cover">` }]));
  S.cart.add({ id: id, sig: "piece:" + index + ":" + size, addedAt: new Date().toISOString(), ready: true,
    sku: it[4], handle: it[4].toLowerCase(), title: it[1], brand: "Dirty Money", code: it[4], method: "dtf", decoration: "Our design",
    designName: "", notes: "", studioUrl: "item.html?d=" + index, contact: {}, pieces: qty,
    pricing: { currency: "USD", sale_total: it[2] * qty, list_total: it[2] * qty, saved: 0, discount_pct: 0, per_piece: it[2], setup: 0, upcharge: 0, rows: [] },
    names: [], designs: [{ number: 1, label: "Design 1", colours: [{ key: it[5], code: it[5], name: it[5], hex: it[6], sizes: sizes }], positions: [] }],
    files: [], blobs: { thumbs: thumbs }, fonts: [] });
  location.href = "cart.html?added=" + encodeURIComponent(id);
}
function fit(){
  document.querySelectorAll(".word").forEach(w => {
    const s = w.firstElementChild, cs = getComputedStyle(w);
    const room = w.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    w.style.fontSize = "100px";
    w.style.fontSize = (100 * room / s.getBoundingClientRect().width) + "px";
  });
}
document.fonts.ready.then(fit); addEventListener("resize", fit); addEventListener("load", fit);
/* a scrollbar that appears after the page fills in also changes the room */
if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(fit)).observe(document.documentElement);
/* ===== motion layer: picture morph between pages, drag to scroll ===== */
/* the picture you press grows into the item page's main picture */
addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href^="item.html"]'); if (!a) return;
  document.querySelectorAll("[data-morph]").forEach(x => { x.style.viewTransitionName = ""; delete x.dataset.morph; });
  const pics = [...a.querySelectorAll("img")], pic = (a.matches(":hover") && pics.find(p => p.classList.contains("model"))) || pics[0];
  if (pic) { pic.style.viewTransitionName = "piece"; pic.dataset.morph = "1"; }
}, true);
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  /* rows that scroll sideways can be dragged with the mouse */
  let row = null, startX = 0, startLeft = 0, moved = false;
  addEventListener("pointerdown", e => { row = e.pointerType === "mouse" && e.button === 0 && e.target.closest ? e.target.closest(".scroller, .tiles:not(.four)") : null; if (row) { startX = e.clientX; startLeft = row.scrollLeft; moved = false; } });
  addEventListener("pointermove", e => { if (!row) return; const d = e.clientX - startX; if (Math.abs(d) > 6) { moved = true; row.classList.add("dragging"); } if (moved) row.scrollLeft = startLeft - d; });
  addEventListener("pointerup", () => { if (row) { const r = row; setTimeout(() => r.classList.remove("dragging"), 0); row = null; } });
  addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  addEventListener("dragstart", e => { if (e.target.closest && e.target.closest(".scroller, .tiles")) e.preventDefault(); });
}
/* sideways rows: arrow buttons and a line that shows how far along you are */
function rowArrows(){
  document.querySelectorAll(".scroller, .tiles:not(.four)").forEach(row => {
    if (row.dataset.nav || !row.children.length) return; row.dataset.nav = "1";
    const nav = document.createElement("div"); nav.className = "row-nav";
    nav.innerHTML = `<span class="track"><i></i></span><button type="button" aria-label="Scroll back">&larr;</button><button type="button" aria-label="Scroll forward">&rarr;</button>`;
    row.after(nav);
    const [back, next] = nav.querySelectorAll("button"), bar = nav.querySelector("i");
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      nav.hidden = max < 4;
      back.disabled = row.scrollLeft < 4; next.disabled = row.scrollLeft > max - 4;
      const part = row.clientWidth / row.scrollWidth;
      bar.style.width = part * 100 + "%"; bar.style.left = (max > 0 ? row.scrollLeft / max : 0) * (1 - part) * 100 + "%";
    };
    const step = dir => row.scrollBy({ left: dir * Math.max(240, row.clientWidth * .8), behavior: calm ? "auto" : "smooth" });
    back.onclick = () => step(-1); next.onclick = () => step(1);
    row.addEventListener("scroll", update, { passive: true }); addEventListener("resize", update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(row);
    update();
  });
}
