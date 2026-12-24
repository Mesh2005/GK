const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const calm = document.documentElement.classList.contains("calm");
const page = document.body.dataset.page;
const query = new URLSearchParams(location.search);

/* Every photo has lighter copies (name-500.webp and so on). The browser picks the one that fits the screen.
   A photo that is not in this list is simply loaded as it is, so give a new photo a new file name. */
const COPIES = {"crest":[[240,240],[480,480],[900,900]],"abeysinghe":[[300,300],[700,522]],"chandrarajan":[[300,300],[700,700]],"canada":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"kalaielan":[[300,300],[700,700]],"logo":[[360,360],[700,700]],"india":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"business":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"mathuja":[[300,300],[700,700]],"childhood":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"it":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"dubai":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"sankalpana":[[300,300],[700,700]],"wijesinghe":[[300,300],[700,700]],"student":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"nurse":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2600,2600]],"usa":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200]],"malaysia":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]]};
const pic = (src, sizes, extra = 'loading="lazy"') => {
  const name = src.split("/").pop().split(".")[0], list = COPIES[name];
  return `src="${src}" ${list ? `srcset="${list.map(([w, real]) => `assets/img/${name}-${w}.webp ${real}w`).join(", ")}" sizes="${sizes}"` : ""} decoding="async" ${extra}`;
};
const photo = (src, sizes, extra = 'loading="lazy"') => `<img ${pic(src, sizes, extra)} alt="">`;

/* Saved courses: kept in this browser only */
const keyOf = c => `${c.name}|${c.place}|${c.university || ""}`;
const saved = {
  all() { try { return JSON.parse(localStorage.getItem("tpk-saved")) || []; } catch { return []; } },
  has(c) { return this.all().includes(keyOf(c)); },
  flip(c) {
    const k = keyOf(c), now = this.all();
    try { localStorage.setItem("tpk-saved", JSON.stringify(now.includes(k) ? now.filter(x => x !== k) : [...now, k])); } catch { /* storage is off: nothing to keep */ }
    this.show();
  },
  show() {
    const n = this.all().length, a = $(".kept");
    a.hidden = !n;
    a.innerHTML = `${HEART}<span>Saved</span><b>${n}</b>`;
  }
};
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5.5 16 3 12.6 3 9.1 3 6.300 5.200 4.200 7.800 4.200c1.700 0 3.300.9 4.200 2.400.9-1.500 2.500-2.400 4.200-2.400 2.600 0 4.800 2.100 4.800 4.900 0 3.500-2.500 6.900-9 11.400z"/></svg>';

/* The menu, shared by every page: small flat icons that float over the page.
   Pressing one makes it grow into a big view of that page. Pressing the big view opens the page.
   Computers have the icons down the left side, phones and tablets along the bottom, always on a gentle curve. */
const slug = p => p.page.replace(".html", "");
const LINES = {
  phone: "M5 3.500h4l1.700 4.500-2.300 1.700a12 12 0 0 0 5.900 5.900L16 13.300l4.500 1.700v4c0 1-.7 1.500-1.500 1.500C10.500 20.500 3.500 13.500 3.500 5c0-.8.5-1.500 1.500-1.500Z",
  shut: "M5 5l14 14M19 5 5 19"
};
const line = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${LINES[name]}"/></svg>`;
/* flat icons in two colours: class a is the main colour, b the second one, l a thin line in the colour of the tile */
const ICONS = {
  Home: '<path class="b" d="M21.500 5h4v6.500l-4-3.400Z"/><path class="a" d="M14.700 4.300a2 2 0 0 1 2.600 0l11.200 9.600c.9.800.4 2.100-.8 2.100H26v10.500a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V16H4.300c-1.200 0-1.700-1.300-.8-2.100Z"/><path class="b" d="M13 28.500V21a3 3 0 0 1 6 0v7.500Z"/>',
  "TPK Academy": '<path class="a" d="M14.900 3.600a2.300 2.300 0 0 1 2.200 0l11 5.900c.6.300.9.800.9 1.400V13H3v-2.100c0-.6.3-1.100.9-1.400Z"/><path class="b" d="M6 15h4v8.500H6ZM14 15h4v8.500h-4ZM22 15h4v8.500h-4Z"/><path class="a" d="M4.500 25.500h23A1.500 1.500 0 0 1 29 27v1.500H3V27a1.500 1.500 0 0 1 1.500-1.500Z"/>',
  Courses: '<path class="a" d="M15.200 8.200C12.300 6 8.700 5.100 4.500 5A1.500 1.500 0 0 0 3 6.500v16A1.500 1.500 0 0 0 4.500 24c4 .1 7.600.9 10.700 3Z"/><path class="b" d="M16.800 8.200C19.700 6 23.300 5.100 27.500 5A1.500 1.500 0 0 1 29 6.500v16a1.500 1.500 0 0 1-1.500 1.500c-4 .1-7.600.9-10.700 3Z"/><path class="l" d="M6.500 11.200c2 .2 3.800.6 5.500 1.300M6.500 15.700c2 .2 3.800.6 5.500 1.300"/>',
  "Study Abroad": '<circle class="a" cx="14.500" cy="17.500" r="11.500"/><path class="l" d="M3 17.500h23M14.500 6c-6.500 7-6.500 16 0 23M14.500 6c6.500 7 6.500 16 0 23"/><path class="t" d="M23.500 1.500a6.500 6.500 0 0 1 6.500 6.500c0 4.500-6.500 10-6.500 10S17 12.500 17 8a6.500 6.500 0 0 1 6.500-6.500Z"/><path class="b" d="M23.500 3a5 5 0 0 1 5 5c0 3.500-5 8-5 8s-5-4.500-5-8a5 5 0 0 1 5-5Z"/><circle class="w" cx="23.500" cy="8" r="1.900"/>',
  About: '<path class="b" d="M9.500 18 7.300 29.300 16 25.500l8.700 3.800L22.500 18Z"/><circle class="a" cx="16" cy="12.500" r="9.500"/><path class="w" d="m16 6.700 1.800 3.700 4 .5-3 2.800.8 4-3.600-2-3.600 2 .8-4-3-2.800 4-.5Z"/>',
  Staff: '<circle class="b" cx="22.500" cy="11" r="4.500"/><path class="b" d="M20.500 27.500H28a2 2 0 0 0 2-2.200c-.5-4.800-3.200-7.800-7.500-7.800-1.500 0-2.800.4-3.900 1Z"/><circle class="t" cx="12" cy="10" r="7"/><path class="t" d="M0 28.500C0 21 4.500 16 12 16s12 5 12 12.500Z"/><circle class="a" cx="12" cy="10" r="5.500"/><path class="a" d="M4 27.500a2 2 0 0 1-2-2.300C2.700 20.300 6.400 17.500 12 17.500s9.300 2.800 10 7.700a2 2 0 0 1-2 2.300Z"/>',
  Contact: '<path class="b" d="M14 12h12.500a3.500 3.500 0 0 1 3.500 3.500v6a3.500 3.500 0 0 1-3 3.500v4.500L21.500 25H14a3.500 3.500 0 0 1-3.500-3.500v-6A3.500 3.500 0 0 1 14 12Z"/><path class="t" d="M6 2h13.500a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-6L5.500 25.500V19A5 5 0 0 1 1 14V7a5 5 0 0 1 5-5Z"/><path class="a" d="M6 3.500h13.500A3.500 3.500 0 0 1 23 7v7a3.500 3.500 0 0 1-3.500 3.500H13L7 22.500v-5H6A3.500 3.500 0 0 1 2.500 14V7A3.500 3.500 0 0 1 6 3.500Z"/><path class="w" d="M7 9.200a1.500 1.500 0 1 1 0 2.600 1.500 1.500 0 0 1 0-2.600ZM12 9.200a1.500 1.500 0 1 1 0 2.600 1.500 1.500 0 0 1 0-2.600ZM17 9.200a1.500 1.500 0 1 1 0 2.600 1.500 1.500 0 0 1 0-2.600Z"/>',
  Apply: '<path class="a" d="M7.500 3h10.300a2 2 0 0 1 1.400.6l5.200 5.200c.4.400.6.900.6 1.400V26.500a2.500 2.500 0 0 1-2.500 2.500h-15A2.500 2.500 0 0 1 5 26.500v-21A2.500 2.500 0 0 1 7.500 3Z"/><path class="l" d="M9.500 11h7M9.500 16h6"/><path class="t" d="m25.500 11.500 5.500 5.500L19.500 28.500l-7.500 2 2-7.500Z"/><path class="b" d="m25.700 13.700 3.100 3.100a1 1 0 0 1 0 1.400l-9.700 9.700-4.600 1.100 1.100-4.600 9.700-9.700a.3.300 0 0 1 .4-1Z"/>'
};
const icon = name => `<svg class="flat" viewBox="0 0 32 32" aria-hidden="true">${ICONS[name]}</svg>`;
/* the icons, in order: the countries share one, which opens as four pictures */
const inside = PAGES.filter(p => p.inside);
const ITEMS = PAGES.filter(p => p === inside[0] || !p.inside).map(p => p.inside ? { name: "Study Abroad", note: "Choose a country", all: inside } : p);
const here = p => p.all ? p.all.some(x => x.page === page) : p.page === page;
/* the logo is a solid object: each part is a stack of thin slices, dark at the sides and in its own colour at the front */
const solid = (part, slices) => `<span class="part p-${part}">${Array.from({ length: slices }, (_, i) => `<img src="assets/img/logo-${part}-${i && i < slices - 1 ? "side" : "front"}.webp" alt="" style="--z:${i - (slices - 1) / 2}">`).join("")}</span>`;
$("#header").innerHTML = `<a class="logo" href="index.html" aria-label="The Pacific Kalvin Academy, home"><span class="turn"><span class="sway">${solid("mark", 13)}${solid("name", 4)}${solid("line", 4)}</span></span></a>
  <div class="side"><a class="kept" href="courses.html?saved=1" hidden></a><a class="call" href="${SITE.phoneLink}">${line("phone")}<span>${SITE.phone}</span></a></div>
  <nav class="dock" aria-label="Main">${ITEMS.map((p, i) => {
    const kind = `class="dot${here(p) ? " here" : ""}${p.name === "Apply" ? " apply" : ""}" style="--i:${i};--a:${Math.sin(Math.PI * (i + .5) / ITEMS.length).toFixed(3)}"${here(p) ? ' aria-current="page"' : ""}`, face = `<i>${icon(p.name)}</i><span>${p.name}</span>`;
    return p.all ? `<button ${kind}>${face}</button>` : `<a ${kind} href="${p.page}">${face}</a>`;
  }).join("")}</nav>`;
saved.show();
{
  document.body.insertAdjacentHTML("beforeend", `<div class="veil"></div><div class="big" role="dialog" aria-label="">
    ${PAGES.map(p => `<a class="layer" href="${p.page}"><img alt=""></a>`).join("")}
    <div class="layer worlds">${inside.map(p => `<a href="${p.page}">${photo(COUNTRIES.find(c => c.page === p.page).image, "(max-width:700px) 80vw, (max-width:1099px) 60vh, 72vh", 'loading="lazy"')}<b>${p.name}</b></a>`).join("")}</div>
    <div class="about"><b></b><span></span><i></i></div><button class="shut" aria-label="Close">${line("shut")}</button><div class="cover"></div></div>`);
  const root = document.documentElement, dots = $$(".dot"), big = $(".big"), cover = $(".cover", big), veil = $(".veil"), layers = $$(".layer", big), worlds = $(".worlds", big);
  const side = matchMedia("(min-width:1100px) and (hover:hover)");
  const EASE = "cubic-bezier(.32,.72,.1,1)";
  let now = -1, busy = false, since = 0, run = 0;

  const layerOf = p => p.all ? worlds : layers[PAGES.indexOf(p)];
  const fill = layer => {
    const img = $("img", layer), p = PAGES[layers.indexOf(layer)];
    if (!p || img.src) return;
    if (innerWidth <= 700) { img.src = `assets/pages/${slug(p)}-s.webp`; return; }
    img.sizes = "100vw";
    img.srcset = ["", "-1900", "-2700"].map((x, i) => `assets/pages/${slug(p)}${x}.webp ${[1200, 1900, 2700][i]}w`).join(", ");
    img.src = `assets/pages/${slug(p)}.webp`;
  };
  /* where the big view must sit, and how it must be cut, to look exactly like something small at `r` */
  const small = (r, c) => {
    const s = Math.max(r.width / c.width, r.height / c.height) || .05, x = (c.width - r.width / s) / 2, y = (c.height - r.height / s) / 2, round = r.width * .3 / s;
    return { transform: `translate(${r.left + r.width / 2 - c.left - c.width / 2}px,${r.top + r.height / 2 - c.top - c.height / 2}px) scale(${s})`, clipPath: `inset(${y}px ${x}px ${y}px ${x}px round ${round}px)`, s };
  };
  const whole = () => ({ transform: "translate(0px,0px) scale(1)", clipPath: `inset(0px 0px 0px 0px round ${getComputedStyle(big).borderRadius})` });
  const spot = () => { const c = { width: big.offsetWidth, height: big.offsetHeight, left: big.offsetLeft, top: big.offsetTop }; return c; };
  const move = (from, to, duration) => { const { s: _, ...a } = from, { s: __, ...b } = to; return calm ? { finished: Promise.resolve() } : big.animate([a, b], { duration, easing: EASE, fill: "both" }); };
  const settle = () => big.getAnimations().forEach(a => a.cancel());

  const words = p => {
    $(".about b", big).textContent = p.name;
    $(".about span", big).textContent = p.note;
    $(".about i", big).textContent = p.all ? "" : p.page === page ? "You are here" : "Open page";
    big.setAttribute("aria-label", p.name);
    if (!p.all) layerOf(p).setAttribute("aria-label", p.page === page ? `${p.name}, you are here` : `Open ${p.name}`);
  };
  const mark = k => dots.forEach((d, i) => { d.classList.toggle("gone", i === k); if (i === k) d.setAttribute("aria-expanded", "true"); else d.removeAttribute("aria-expanded"); });
  const focus = p => (p.all ? $("a", worlds) : layerOf(p)).focus({ preventScroll: true });

  const open = k => {
    if (busy || k === now) return;
    const p = ITEMS[k], was = now, layer = layerOf(p), my = ++run;
    now = k; since = performance.now();
    fill(layer); words(p);
    const box = $("i", dots[k]).getBoundingClientRect();
    mark(k);
    if (was < 0) {
      settle();
      layers.forEach(x => x.classList.toggle("on", x === layer));
      root.classList.add("viewing"); big.classList.add("on");
      $$("#main, #footer, .wa").forEach(x => { x.inert = true; });
      const from = small(box, spot());
      cover.className = `cover${dots[k].classList.contains("apply") ? " apply" : here(p) ? " here" : ""}`;
      cover.innerHTML = icon(p.name);
      cover.style.setProperty("--ico", `${$("svg", dots[k]).clientWidth / from.s}px`);
      move(from, whole(), 640);
      cover.getAnimations().forEach(a => a.cancel());
      if (!calm) cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 170, easing: "ease-out", fill: "both" });
    } else {
      /* another icon while the view is open: its page slides over the one before */
      const old = layers.find(x => x.classList.contains("on") && x !== layer), up = k > was;
      layers.forEach(x => { x.classList.toggle("on", x === layer || x === old); x.classList.toggle("over", x === layer); });
      const done = () => { if (my === run) layers.forEach(x => x.classList.toggle("on", x === layer)); };
      if (calm) done();
      else layer.animate([{ clipPath: up ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)", translate: up ? "0 12%" : "0 -12%" }, { clipPath: "inset(0 0 0 0)", translate: "0 0" }], { duration: 560, easing: EASE }).finished.then(done, () => {});
    }
    focus(p);
  };

  const close = back => {
    if (now < 0 || busy) return;
    const k = now, my = ++run, d = dots[k];
    now = -1;
    root.classList.remove("viewing");
    $$("#main, #footer, .wa").forEach(x => { x.inert = false; });
    if (back) d.focus({ preventScroll: true });
    const state = { transform: getComputedStyle(big).transform, clipPath: getComputedStyle(big).clipPath }, from = state.clipPath === "none" ? whole() : state;
    settle();
    cover.className = `cover${d.classList.contains("apply") ? " apply" : d.classList.contains("here") ? " here" : ""}`;
    cover.innerHTML = icon(ITEMS[k].name);
    const to = small(d.getBoundingClientRect(), spot());
    cover.style.setProperty("--ico", `${$("svg", d).clientWidth / to.s}px`);
    cover.getAnimations().forEach(a => a.cancel());
    if (!calm) cover.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 60, fill: "both" });
    move(from, to, 440).finished.then(() => { if (my !== run) return; big.classList.remove("on"); mark(-1); settle(); }, () => {});
  };

  /* the big view, or one country in it, grows until it is the page, then the page itself opens */
  const jump = (i, el) => {
    if (busy) return;
    const p = PAGES[i], layer = layers[i], img = $("img", layer), go = () => {
      location.href = p.page;
      /* the page never came: put the menu back to work */
      setTimeout(() => { busy = false; settle(); big.classList.remove("grow"); root.classList.remove("leaving"); close(); }, 8000);
    };
    fill(layer);
    if (calm) return go();
    busy = true; run++;
    const a = el.getBoundingClientRect(), tile = el !== big, size = a.width / innerWidth, m = tile ? 0 : new DOMMatrix(getComputedStyle(img).transform).m42 / size;
    const photoOf = tile && $("img", el);
    settle();
    root.classList.add("leaving"); big.classList.add("grow");
    layers.forEach(x => x.classList.toggle("on", x === layer));
    if (tile) {
      cover.className = "cover photo";
      cover.innerHTML = "";
      cover.append(Object.assign(new Image(), { src: photoOf.currentSrc || photoOf.src, alt: "" }));
      cover.getAnimations().forEach(x => x.cancel());
      cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, delay: 160, fill: "both" });
    } else img.animate([{ transform: `translateY(${m}px)` }, { transform: "none" }], { duration: 560, easing: EASE, fill: "both" });
    const start = tile ? small(a, { width: innerWidth, height: innerHeight, left: 0, top: 0 })
      : { transform: `translate(${a.left + a.width / 2 - innerWidth / 2}px,${a.top + innerHeight * size / 2 - innerHeight / 2}px) scale(${size})`, clipPath: `inset(0px 0px ${Math.max(0, innerHeight - a.height / size)}px 0px round 2rem)` };
    move(start, { transform: "translate(0px,0px) scale(1)", clipPath: "inset(0px 0px 0px 0px round 0px)" }, 560).finished.then(go, go);
  };

  const plain = e => !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button);
  dots.forEach((d, k) => {
    d.onclick = e => { if (!plain(e)) return; e.preventDefault(); open(k); };
    d.onpointerdown = () => fill(layerOf(ITEMS[k]));
  });
  const press = (e, i, el) => {
    if (!plain(e)) return;
    e.preventDefault();
    /* the second half of a double click must not open the page by accident */
    if (performance.now() - since < 350) return;
    if (PAGES[i].page === page && !location.search) { close(true); scrollTo({ top: 0 }); return; }
    jump(i, el);
  };
  PAGES.forEach((p, i) => { layers[i].onclick = e => press(e, i, big); });
  $$("a", worlds).forEach((a, k) => { a.onclick = e => press(e, PAGES.indexOf(inside[k]), a); });
  $(".shut", big).onclick = () => close(true);
  veil.onclick = () => { if (performance.now() - since > 350) close(); };
  addEventListener("keydown", e => { if (e.key === "Escape") close(true); });
  /* the page behind stays still while the big view is open */
  [veil, big].forEach(x => { x.addEventListener("wheel", e => e.preventDefault(), { passive: false }); x.addEventListener("touchmove", e => e.preventDefault(), { passive: false }); });
  side.onchange = () => close();

  /* Home stands alone. Pointing at it (or tapping it, or reaching it with the Tab key) makes the other icons jump out;
     they go back behind it when the pointer leaves or the page is tapped */
  const dock = $(".dock"), isOut = () => dock.classList.contains("out");
  let tuck = 0;
  const spread = on => { clearTimeout(tuck); tuck = 0; dock.classList.toggle("out", on); root.classList.toggle("spread", on); };
  const later = ms => { if (!tuck) tuck = setTimeout(() => { tuck = 0; if (now < 0 && !busy && !$(".dot:focus-visible", dock)) spread(false); }, ms); };
  dots[0].addEventListener("pointerenter", e => { if (e.pointerType !== "touch") spread(true); });
  dots[0].addEventListener("click", e => { if (isOut() || !plain(e)) return; e.preventDefault(); e.stopImmediatePropagation(); spread(true); }, true);
  dock.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) spread(true); });
  dock.addEventListener("focusout", () => later(200));
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch" || !isOut()) return;
    const r = dock.getBoundingClientRect(), near = e.clientX > r.left - 40 && e.clientX < r.right + 70 && e.clientY > r.top - 40 && e.clientY < r.bottom + 40;
    if (near) { clearTimeout(tuck); tuck = 0; } else if (now < 0) later(450);
  }, { passive: true });
  addEventListener("pointerdown", e => { if (now < 0 && isOut() && !dock.contains(e.target)) later(60); }, { passive: true });
  /* the first page of a visit shows once what is behind Home */
  try { if (!sessionStorage.getItem("tpk-dock")) { sessionStorage.setItem("tpk-dock", 1); setTimeout(() => { if (!isOut()) { spread(true); later(2600); } }, 1300); } } catch {}

  /* once the page has settled, load the pictures one by one, so that a big view opens without waiting.
     Phones load each picture when its icon is pressed, to save data */
  const fetchAll = async () => { for (const x of layers) { if (innerWidth <= 700 || x === worlds) return; fill(x); await $("img", x).decode().catch(() => {}); } };
  addEventListener("load", () => setTimeout(fetchAll, 900));
  /* coming back with the browser's back button */
  addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
}
$("#footer").innerHTML = `<div class="foot"><img ${pic("assets/img/crest.png", "9rem")} alt="">
  <div><h2>Academy</h2>${PAGES.filter(p => p.name !== "Home" && !p.inside).map(p => `<a href="${p.page}">${p.name}</a>`).join("")}</div>
  <div><h2>Study Abroad</h2>${COUNTRIES.map(c => `<a href="${c.page}">${c.name}</a>`).join("")}</div>
  <div><h2>Talk to us</h2><a href="${SITE.phoneLink}">${SITE.phone}</a><a href="https://wa.me/${SITE.whatsapp}">WhatsApp</a><p>${SITE.hours.replace(/ (am|pm)/g, "&nbsp;$1")}</p></div></div>
  <p class="legal">The Pacific Kalvin Academy is part of GK Vector Prime Enterprises Pvt Ltd.</p>`;
if (!["contact.html", "apply.html"].includes(page)) {
  document.body.insertAdjacentHTML("beforeend", `<a class="btn wa away" href="${waLink("Hello, I would like to ask about a course.")}" target="_blank" rel="noopener">Chat on WhatsApp</a>`);
  /* it waits until the opening has been read, and steps aside for the footer */
  const wa = $(".wa"), place = () => wa.classList.toggle("away", scrollY < innerHeight * .6 || $("#footer").getBoundingClientRect().top < innerHeight);
  addEventListener("scroll", place, { passive: true });
  place();
}

/* The folding screen: four photos, one at a time swings open. On the home page the headline follows it */
const find = s => `courses.html?find=${encodeURIComponent(s.find)}`;
if ($("#screen")) {
  const box = $("#screen"), role = $("#role");
  box.innerHTML = SUBJECTS.map((s, i) => `<div class="leaf" style="--i:${i};--fx:${s.fx};--fy:${s.fy}"><div class="face"><img ${pic(s.image, "(max-width:900px) 130vw, 68vw", i ? 'fetchpriority="low"' : 'fetchpriority="high"')} alt=""></div>
    <button class="hit">${s.name}</button>
    <div class="cap"><p>${s.summary}</p><a class="btn white see" href="${find(s)}">See the courses</a></div></div>`).join("") + '<button class="hold"></button>';
  const leaves = $$(".leaf", box), hold = $(".hold", box);
  let now = -1, play = !calm, spent = 0, tabbing = false;
  /* the headline always fills the line: the letters grow wider or narrower to fit the word */
  const fits = {}, rule = document.createElement("span");
  rule.className = "rule";
  const measure = () => {
    if (!role) return;
    const h = $(".become"), wide = h.clientWidth, two = getComputedStyle(h).flexDirection === "column";
    h.append(rule);
    const best = text => {
      let lo = 75, hi = 125;
      rule.style.fontSize = ""; rule.textContent = text;
      for (let k = 0; k < 6; k++) { const m = (lo + hi) / 2; rule.style.fontStretch = m + "%"; if (rule.offsetWidth <= wide) lo = m; else hi = m; }
      rule.style.fontStretch = lo.toFixed(1) + "%";
      const over = rule.offsetWidth / wide;
      return { w: lo.toFixed(1) + "%", s: over > 1 ? (1 / over).toFixed(3) : 1 };
    };
    SUBJECTS.forEach(s => { fits[s.job] = best(two ? s.job : `Become a ${s.job}`); });
    fits.first = two ? best("Become a") : null;
    rule.remove();
    if (now >= 0) fit();
  };
  const fit = () => {
    const f = fits[SUBJECTS[now].job], a = fits.first || f, one = $(".fit", role.parentElement);
    if (!f) return;
    one.style.fontStretch = a.w; one.style.fontSize = a.s + "em";
    role.style.fontStretch = f.w; role.style.fontSize = f.s + "em";
  };
  const show = i => {
    now = i % leaves.length; spent = 0;
    leaves.forEach((x, k) => x.classList.toggle("on", k === now));
    document.documentElement.style.setProperty("--tint", SUBJECTS[now].tint);
    if (role) { fit(); role.innerHTML = [...SUBJECTS[now].job].map((c, k) => `<span class="lt" style="--n:${k}">${c}</span>`).join(""); }
  };
  const label = () => { hold.classList.toggle("off", !play); hold.setAttribute("aria-label", play ? "Pause slideshow" : "Play slideshow"); };
  leaves.forEach((x, i) => {
    $(".hit", x).onclick = () => { show(i); $(".see", x).focus({ preventScroll: true }); };
    if (page === "courses.html") $(".see", x).onclick = e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const q = $(".course-list .search"); q.value = SUBJECTS[i].find; q.dispatchEvent(new Event("input")); $("#all").scrollIntoView({ block: "start" }); };
  });
  hold.onclick = () => { play = !play; label(); };
  /* it keeps playing under the mouse, and waits for someone moving through it with the Tab key */
  addEventListener("keydown", e => { if (e.key === "Tab") tabbing = true; });
  addEventListener("pointerdown", () => { tabbing = false; });
  measure(); show(0); label();
  document.fonts.ready.then(measure);
  document.fonts.addEventListener?.("loadingdone", measure);
  addEventListener("resize", measure);
  setInterval(() => {
    const r = box.getBoundingClientRect();
    if (play && !document.hidden && r.bottom > 80 && r.top < innerHeight && !(tabbing && document.activeElement?.closest?.(".cap")) && (spent += 250) >= 4500) show(now + 1);
  }, 250);
}


/* The sentence that finds a level */
if ($("#f-done")) {
  const done = ["O/L", "A/L", "a diploma", "a bachelor's degree", "a master's degree"], a = $("#f-done"), b = $("#f-subject"), out = $("#answer");
  done.forEach((d, i) => a.add(new Option(d, i)));
  SUBJECTS.forEach((s, i) => b.add(new Option(s.id === "it" ? "IT" : s.name.toLowerCase(), i)));
  a.value = 1;
  const draw = () => {
    const s = SUBJECTS[b.value], l = s.levels[s.startAt[a.value]];
    out.innerHTML = `<div><p>Start with</p><h3>${l.name}</h3></div><p>${l.time ? `Takes ${l.time}. ` : ""}${l.focus}</p>
      <a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello, I have finished ${done[a.value]} and I am interested in ${l.name} (${s.name}). Can you help me apply?`)}">Ask on WhatsApp</a>`;
  };
  a.onchange = b.onchange = draw;
  draw();
}

/* The staircase: every level is a solid step. The chosen step slides forward */
if ($("#stairs")) {
  const pick = $("#pick"), box = $("#stairs"), text = $("#step-text");
  pick.innerHTML = SUBJECTS.map(s => `<button>${s.name}</button>`).join("");
  const step = (s, i) => {
    const l = s.levels[i];
    $$(".step", box).forEach((x, k) => { x.classList.toggle("on", k === i); $("button", x).setAttribute("aria-pressed", k === i); });
    text.innerHTML = `<h3>${l.name}</h3><p>${l.time ? `Takes ${l.time}. ` : ""}${l.focus}</p><a class="link" href="apply.html?course=${encodeURIComponent(l.name)}">Apply for this level</a>`;
  };
  const show = i => {
    const s = SUBJECTS[i], n = s.levels.length;
    $$("button", pick).forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    box.style.setProperty("--n", n);
    box.innerHTML = `<div class="flight">${s.levels.map((l, k) => `<div class="step${k > (n - 1) / 2 ? " deep" : ""}" style="--i:${k};--k:${(k / (n - 1)).toFixed(2)}"><i class="tread"></i><i class="wallside"></i><button><b>${l.short}</b><span>${l.time || ""}</span></button></div>`).join("")}</div>`;
    $$(".step button", box).forEach((b, k) => { b.onclick = () => step(s, k); });
    step(s, 0);
  };
  $$("button", pick).forEach((b, i) => { b.onclick = () => show(i); });
  show(0);
}

/* Countries: names beside the globe on the home page, cards on the country pages */
if ($("#lands")) $("#lands").innerHTML = COUNTRIES.map(c => `<a href="${c.page}">${photo(c.image, "6rem")}<span><b>${c.name}</b><small>${c.note}</small></span></a>`).join("");
if ($("#others")) $("#others").innerHTML = COUNTRIES.filter(c => c.page !== page).map(c => `<a class="card flip" href="${c.page}">${photo(c.image, "(max-width:900px) 100vw, 45vw")}<span><b>${c.title || `Study in ${c.name}`}</b><small>${c.note}</small></span></a>`).join("");

/* The globe. Routes leave Sri Lanka; the globe turns to one country after another, or to the one you point at */
if ($("#globe") && typeof LAND !== "undefined") {
  const cv = $("#globe"), g = cv.getContext("2d"), rows = $$("#lands a"), R = Math.PI / 180;
  const vec = (lon, lat) => [Math.cos(lat * R) * Math.sin(lon * R), Math.sin(lat * R), Math.cos(lat * R) * Math.cos(lon * R)];
  const mix = (a, b, t) => { const w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return a.map((v, i) => v * p + b[i] * q); };
  const small = innerWidth <= 900, dots = [];
  for (let i = 0; i < LAND.length; i += small ? 4 : 2) dots.push(vec(LAND[i] / 10, LAND[i + 1] / 10));
  const home = vec(79.9, 6.9), trips = COUNTRIES.map(c => {
    const to = vec(...c.at), far = Math.acos(home[0] * to[0] + home[1] * to[1] + home[2] * to[2]), mid = mix(home, to, .5);
    return { c, far, lon: Math.atan2(mid[0], mid[2]), lat: Math.max(-.2, Math.min(1.2, Math.asin(mid[1]))), zoom: Math.max(1, Math.min(1.55, .9 / far)), path: Array.from({ length: 41 }, (_, k) => { const lift = 1 + Math.sin(k / 40 * Math.PI) * Math.min(.42, far * .3); return mix(home, to, k / 40).map(v => v * lift); }) };
  });
  let size = 0, dpr = 1, now = 0, lon = trips[0].lon - 2.4, lat = .3, zoom = .9, since = performance.now(), seen = false, drag = null, held = false, raf = 0;
  const pick = i => { if (i === now) return; now = i; since = performance.now(); rows.forEach((x, k) => x.classList.toggle("on", k === i)); };
  rows.forEach((x, i) => { x.onpointerenter = x.onfocus = () => { held = true; pick(i); }; x.onpointerleave = x.onblur = () => { held = false; since = performance.now(); }; });
  rows[0].classList.add("on");
  const sheet = document.createElement("canvas"), p = sheet.getContext("2d");
  const paint = (r, cx, cy, cl, sl, ct, st) => {
    if (sheet.width !== cv.width) sheet.width = sheet.height = cv.width;
    p.setTransform(dpr, 0, 0, dpr, 0, 0);
    p.clearRect(0, 0, size, size);
    const shade = p.createRadialGradient(size * .34, size * .26, size * .05, cx, cy, size * .5);
    shade.addColorStop(0, "#1d6478"); shade.addColorStop(.55, "#0c3646"); shade.addColorStop(1, "#061f29");
    p.fillStyle = shade; p.beginPath(); p.arc(cx, cy, size * .485, 0, 7); p.fill();
    p.save(); p.clip();
    /* land: three strengths, stronger towards the middle */
    const w = Math.max(1.6, size * .0074) * Math.sqrt(zoom);
    for (const [lo, hi, a] of [[.02, .3, .28], [.3, .62, .6], [.62, 2, .95]]) {
      p.fillStyle = `rgba(207,221,255,${a})`; p.beginPath();
      for (const d of dots) {
        const z0 = d[0] * sl + d[2] * cl, z = d[1] * st + z0 * ct;
        if (z < lo || z >= hi) continue;
        const x = cx + (d[0] * cl - d[2] * sl) * r, y = cy - (d[1] * ct - z0 * st) * r, k = w * (.45 + .55 * z);
        p.moveTo(x + k / 2, y); p.arc(x, y, k / 2, 0, 6.3);
      }
      p.fill();
    }
    p.restore();
  };
  const draw = t => {
    raf = 0;
    if (!seen) return;
    const trip = trips[now];
    if (!held && !drag && t - since > 5200) pick((now + 1) % trips.length);
    const was = [lon, lat, zoom];
    if (!drag) {
      const ease = calm ? 1 : .045, turn = ((trip.lon - lon + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      lon += turn * ease; lat += (trip.lat - lat) * ease; zoom += (trip.zoom - zoom) * ease;
    }
    const r = size * .485 * zoom, cx = size / 2, cy = size / 2, cl = Math.cos(lon), sl = Math.sin(lon), ct = Math.cos(lat), st = Math.sin(lat);
    const put = v => { const x = v[0] * cl - v[2] * sl, z0 = v[0] * sl + v[2] * cl; return [cx + x * r, cy - (v[1] * ct - z0 * st) * r, v[1] * st + z0 * ct]; };
    /* the ball and its land are drawn on a sheet of their own, and only again while the globe turns */
    const still = sheet.width === cv.width && Math.abs(lon - was[0]) + Math.abs(lat - was[1]) + Math.abs(zoom - was[2]) < .0005 && !drag;
    if (!still) paint(r, cx, cy, cl, sl, ct, st);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(sheet, 0, 0);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.lineCap = "round";
    const pin = (v, name, main) => {
      const [x, y, z] = put(v);
      if (z < .05 || Math.hypot(x - cx, y - cy) > size * .47) return;
      g.fillStyle = main ? "#ff5a36" : "#fff"; g.beginPath(); g.arc(x, y, size * (main ? .013 : .01), 0, 7); g.fill();
      if (main) { const p = (t / 1600) % 1; g.strokeStyle = `rgba(255,90,54,${1 - p})`; g.lineWidth = 2; g.beginPath(); g.arc(x, y, size * (.013 + p * .05), 0, 7); g.stroke(); }
      if (!name) return;
      const fs = Math.max(14, size * .032); g.font = `700 ${fs}px "Mona Sans","Segoe UI",sans-serif`;
      const tw = g.measureText(name).width + fs * 1.3, up = y < cy || !main, ty = y + (up ? -fs * 2.2 : fs * .7), tx = Math.max(size * .08, Math.min(size * .92 - tw, x - tw / 2));
      g.fillStyle = main ? "#ff5a36" : "#fff"; g.beginPath(); g.roundRect(tx, ty, tw, fs * 1.6, fs * .8); g.fill();
      g.fillStyle = main ? "#0b2e3b" : "#0b2e3b"; g.textBaseline = "middle"; g.fillText(name, tx + fs * .65, ty + fs * .84);
    };
    trips.forEach((tr, i) => {
      const on = i === now, grow = on ? Math.min(1, Math.max(0, (t - since - 500) / 1300)) : 1, n = Math.round(40 * grow);
      if (!on && zoom > 1.4) return;
      g.strokeStyle = on ? "#ff5a36" : "rgba(255,255,255,.35)"; g.lineWidth = on ? Math.max(2.5, size * .007) : 1.5;
      g.beginPath(); let pen = false;
      for (let k = 0; k <= n; k++) { const [x, y, z] = put(tr.path[k]); if (z < 0) { pen = false; continue; } if (pen) g.lineTo(x, y); else g.moveTo(x, y); pen = true; }
      g.stroke();
      if (on && grow === 1) { const q = ((t - since) / 2200) % 1 * 40, k = Math.floor(q), a = tr.path[k], b = tr.path[k + 1] || a, [x, y, z] = put(a.map((v, j) => v + (b[j] - v) * (q - k))); if (z > 0) { g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, size * .013, 0, 7); g.fill(); } }
      if (on) pin(vec(...tr.c.at), tr.c.name, false);
    });
    pin(home, "Sri Lanka", true);
    if (!calm || Math.abs(zoom - trip.zoom) > .01) raf = requestAnimationFrame(draw);
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const fitGlobe = () => { size = cv.clientWidth; dpr = Math.min(devicePixelRatio || 1, 1.6); cv.width = cv.height = size * dpr; go(); };
  new ResizeObserver(fitGlobe).observe(cv);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) { since = performance.now(); go(); } }).observe(cv);
  /* it can be turned by hand */
  cv.onpointerdown = e => { drag = { x: e.clientX, y: e.clientY, lon, lat }; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (!drag) return; const k = 2.2 / size / zoom; lon = drag.lon - (e.clientX - drag.x) * k; lat = Math.max(-1, Math.min(1, drag.lat + (e.clientY - drag.y) * k)); };
  cv.onpointerup = cv.onpointercancel = () => { drag = null; since = performance.now(); };
}

/* The wall of programme names that slides past under "Take your degree in India" */
if ($("#wall")) {
  const names = [...new Set(COURSES.filter(c => c.place === "India").map(c => c.name))].filter(n => n.length < 42), rows = 5, per = Math.ceil(names.length / rows);
  $("#wall").innerHTML = Array.from({ length: rows }, (_, i) => { const r = names.slice(i * per, (i + 1) * per); return `<div style="--i:${i}">${[...r, ...r].map(n => `<span>${n}</span>`).join("")}</div>`; }).join("");
}

/* Counsellor card: a tapped question is sent like a chat message, then answered */
if ($("#chat")) {
  const box = $("#chat"), log = $(".log", box), asks = $(".asks", box), wa = $(".btn", box);
  let wait;
  asks.innerHTML = QUESTIONS.map(x => `<button>${x.q}</button>`).join("");
  const ask = (i, now) => {
    clearTimeout(wait);
    $$("button", asks).forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    wa.href = waLink(`Hello, I have a question: ${QUESTIONS[i].q}`);
    const answer = () => { $(".reply", log).textContent = QUESTIONS[i].a; };
    log.innerHTML = `<p class="mine">${QUESTIONS[i].q}</p><p class="reply"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span></p>`;
    if (now || calm) answer(); else wait = setTimeout(answer, 900);
  };
  $$("button", asks).forEach((b, i) => { b.onclick = () => ask(i); });
  ask(0, true);
}

/* The bookshelf. Every line of BOOKS is a solid book. The open one unfolds into two pages */
$$(".shelf").forEach(box => {
  const place = box.dataset.place, books = BOOKS.filter(b => b.place === place);
  const inside = b => COURSES.filter(c => c.place === place && (place === "Online" ? c.name.includes(b.name === "Early Childhood" ? "Early Childhood" : b.name === "Nursing" ? "Nurs" : b.name) && !(b.name === "Business" && c.name.includes("Childhood")) : c.university === b.name || c.level === b.name));
  const short = (c, b) => place === "USA" ? c.name.replace(/^(Professional Diploma|Mini Master's) in /, "") : place === "Dubai" ? c.name.replace("UK Diploma in ", "") : c.name;
  box.style.setProperty("--n", books.length);
  box.innerHTML = books.map((b, i) => {
    const list = inside(b), fees = [...new Set(list.map(c => c.fee).filter(Boolean))], one = fees.length === 1 ? fees[0] : "", times = [...new Set(list.map(c => c.time).filter(Boolean))], same = place !== "India" && times.length === 1;
    return `<article class="book" style="--i:${i};--tall:${[100, 91, 96, 87, 94, 89, 98][i % 7]}%"><button class="spine" aria-expanded="false"><b>${b.short}</b><span>${list.length}</span></button>
      <div class="pages"><div class="page"><h3${/\w{13}/.test(b.name) ? ' class="long"' : ""}>${b.title || b.name}</h3><p class="at">${b.where}</p><p>${b.about}</p>${one ? `<p class="at">${one}</p>` : ""}<a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about ${b.title || b.name}${place === "Online" ? " courses at TPK Academy" : ""}.`)}">Ask about this</a></div>
      <ul class="page" tabindex="0" aria-label="${b.title || b.name}: courses">${list.map(c => `<li><a href="apply.html?course=${encodeURIComponent(c.name)}&where=${encodeURIComponent(c.place)}"><b>${short(c, b)}</b><small>${[same ? "" : c.time, one ? "" : c.fee].filter(Boolean).join(", ")}</small></a></li>`).join("")}</ul></div></article>`;
  }).join("");
  const all = $$(".book", box), open = i => all.forEach((x, k) => { const on = k === i && !(x.classList.contains("on") && all.length > 1 && innerWidth <= 900); x.classList.toggle("on", on); $(".spine", x).setAttribute("aria-expanded", on); $(".pages", x).inert = !on; });
  all.forEach((x, i) => { $(".spine", x).onclick = () => { open(i); if (innerWidth <= 900 && x.classList.contains("on")) { const y = x.getBoundingClientRect().top; if (y < 10 || y > innerHeight * .5) scrollBy({ top: y - 80, behavior: "smooth" }); } }; $(".pages", x).inert = true; });
  if (innerWidth <= 900) { if (books.length === 1) open(0); }
  else if (calm) open(0);
  else new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { me.disconnect(); if (!$(".book.on", box)) open(0); } }, { rootMargin: "0px 0px -35% 0px" }).observe(box);
});

/* The course list. <div class="course-list" data-place="India"> shows one country, without data-place it shows everything */
$$(".course-list").forEach(box => {
  const place = box.dataset.place, all = COURSES.filter(c => !place || c.place === place), STEP = 12;
  const wrap = box.closest(".has-courses");
  if (wrap) wrap.hidden = !all.length;
  if (!all.length) return;
  $$(".no-courses").forEach(x => { x.hidden = true; });
  const group = c => c.place === "Online" ? "TPK Academy" : c.place, cats = [...new Set(all.map(group))], unis = [...new Set(all.map(c => c.university).filter(Boolean))];
  box.innerHTML = `<div class="tools"><label class="sr" for="q">Search courses</label><input class="search" id="q" type="search" placeholder="Try nursing" autocomplete="off">
    ${place ? "" : `<button class="only" aria-pressed="false">${HEART}Saved</button>`}</div>
    ${cats.length > 1 ? `<div class="cats" role="group" aria-label="Where">${["All", ...cats].map((x, i) => `<button aria-pressed="${!i}">${x}</button>`).join("")}</div>` : ""}
    ${unis.length > 1 ? `<label class="uni">University <select><option value="">All universities</option>${unis.map(x => `<option>${x}</option>`).join("")}</select></label>` : ""}
    <p id="count" role="status"></p><div class="rows"></div><button class="btn line all">Show all</button><a class="btn send" target="_blank" rel="noopener" hidden>Ask about these on WhatsApp</a>`;
  const q = $(".search", box), rows = $(".rows", box), only = $(".only", box), every = $(".all", box), send = $(".send", box), uni = $(".uni select", box);
  let cat = "", full = false, mine = !place && query.has("saved");
  const where = c => [c.place === "Online" ? "TPK Academy, online" : place ? "" : c.place, c.university].filter(Boolean).join(", ");
  const draw = open => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), exact = q.value.trim().toLowerCase();
    const hits = all.filter(c => (!mine || saved.has(c)) && (!cat || group(c) === cat) && (!uni || !uni.value || c.university === uni.value)
      && words.every(w => `${c.name} ${/\bIT\b|Comput|CSE|Information/.test(c.name) ? "IT computing information technology" : ""} ${c.place} ${c.university || ""} ${c.level || ""} ${c.about || ""}`.toLowerCase().includes(w)));
    /* names that match come before courses that only mention the word */
    if (words.length) { const rank = c => { const n = c.name.toLowerCase(); return n === exact ? 0 : words.every(w => n.includes(w)) ? 1 : 2; }; hits.sort((a, b) => rank(a) - rank(b)); }
    const list = full || mine || words.length ? hits : hits.slice(0, STEP);
    if (only) only.setAttribute("aria-pressed", mine);
    $("#count").textContent = hits.length ? `${hits.length} ${hits.length === 1 ? "course" : "courses"}` : mine ? "Nothing saved yet. Tap the heart beside a course to keep it here." : "No course matches that search. Try a shorter word, or ask us on WhatsApp.";
    rows.replaceChildren(...list.map((c, i) => {
      const r = document.createElement("div");
      r.className = "row";
      r.innerHTML = `<button class="name" aria-expanded="false"><b>${c.name}</b><span>${where(c)}</span><span>${c.time || ""}</span></button><button class="heart" aria-label="Save ${c.name}" aria-pressed="${saved.has(c)}">${HEART}</button>
        <div class="more"><div>${c.about ? `<p>${c.about}</p>` : ""}${c.fee ? `<p>Fee: ${c.fee}. A counsellor confirms the current fee.</p>` : ""}<a class="link" href="apply.html?course=${encodeURIComponent(c.name)}&where=${encodeURIComponent(c.place)}">Apply for this course</a><a class="link" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about ${c.name} (${[c.place, c.university].filter(Boolean).join(", ")}).`)}">Ask on WhatsApp</a></div></div>`;
      const b = $(".name", r), h = $(".heart", r);
      b.onclick = () => b.setAttribute("aria-expanded", r.classList.toggle("on"));
      h.onclick = () => { saved.flip(c); h.setAttribute("aria-pressed", saved.has(c)); if (mine) draw(); };
      if (open && !i) b.click();
      return r;
    }));
    every.hidden = list.length === hits.length;
    every.textContent = `Show all ${hits.length} courses`;
    send.hidden = !mine || !hits.length;
    send.href = waLink("Hello, I would like to ask about these courses:\n" + hits.map(c => `- ${c.name} (${[c.place, c.university].filter(Boolean).join(", ")})`).join("\n"));
  };
  q.oninput = () => { mine = false; draw(); };
  if (only) only.onclick = () => { mine = !mine; q.value = ""; draw(); };
  every.onclick = () => { full = true; draw(); $$(".name", rows)[STEP].focus({ preventScroll: true }); };
  $$(".cats button", box).forEach((b, i) => b.onclick = () => { cat = i ? cats[i - 1] : ""; if (uni) { uni.value = ""; [...uni.options].forEach(o => { o.hidden = o.value && cat && !all.some(c => c.university === o.value && group(c) === cat); }); } $$(".cats button", box).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  if (uni) uni.onchange = () => draw();
  const wanted = !place && query.get("find");
  if (wanted) q.value = wanted;
  draw(wanted);
  if (wanted || mine) $("#all").scrollIntoView({ block: "start", behavior: "instant" });
});
/* names offered while typing in the forms */
$$("#course-names").forEach(x => { x.innerHTML = [...new Set(COURSES.map(c => c.name))].map(n => `<option value="${n}">`).join(""); });

/* Question form: opens WhatsApp with the message written */
if ($("#apply")) {
  const f = $("#apply"), sel = f.course;
  sel.value = query.get("course") || "";
  f.onsubmit = e => {
    e.preventDefault();
    const m = f.message.value.trim();
    window.open(waLink(`Hello, my name is ${f.fullname.value.trim()}. ${sel.value.trim() ? `I am interested in: ${sel.value.trim()}.` : ""}${m ? " " + m : ""}`), "_blank", "noopener");
    $("#sent").textContent = "WhatsApp opened in a new tab. Press send there to reach the academy.";
  };
}

/* Online application: three steps, then a check before sending */
if ($("#application")) {
  const f = $("#application"), parts = $$("fieldset", f), marks = $$("#steps li"), done = $("#app-done");
  const MAX = 10, TYPES = ["pdf", "jpg", "jpeg", "png"], files = { identity: [], results: [] };
  const text = (tag, value, cls) => { const e = document.createElement(tag); e.textContent = value; if (cls) e.className = cls; return e; };
  const size = n => n < 1048576 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1048576).toFixed(1)} MB`;
  let step = 0;

  /* links can fill in the course and the place */
  COUNTRIES.forEach(c => f.place.add(new Option(c.name, c.name)));
  f.course.value = query.get("course") || "";
  if ([...f.place.options].some(o => o.value === query.get("where"))) f.place.value = query.get("where");
  if (!SITE.applyUrl) $("#app-preview").hidden = false;

  /* documents stay in the browser until the application is sent */
  $$(".drop", f).forEach(box => {
    const key = box.dataset.key, input = $("input", box), list = $("ul", box), note = $(".drop-note", box);
    const draw = () => {
      list.replaceChildren(...files[key].map((x, i) => {
        const li = document.createElement("li"), b = text("button", "Remove");
        b.type = "button"; b.setAttribute("aria-label", `Remove ${x.name}`);
        b.onclick = () => { files[key].splice(i, 1); note.textContent = ""; draw(); input.focus(); };
        li.append(text("span", x.name), text("small", size(x.size)), b);
        return li;
      }));
    };
    const add = chosen => {
      const bad = [];
      [...chosen].forEach(x => {
        if (!TYPES.includes(x.name.split(".").pop().toLowerCase())) bad.push(`${x.name} is not a PDF, JPG or PNG.`);
        else if (x.size > MAX * 1048576) bad.push(`${x.name} is larger than ${MAX} MB.`);
        else if (files[key].length === 3) bad.push(`You can add up to 3 files here, so ${x.name} was left out.`);
        else if (!files[key].some(y => y.name === x.name && y.size === x.size)) files[key].push(x);
      });
      note.textContent = bad.join(" ");
      draw();
    };
    input.onchange = () => { add(input.files); input.value = ""; };
    box.ondragover = e => { e.preventDefault(); box.classList.add("over"); };
    box.ondragleave = () => box.classList.remove("over");
    box.ondrop = e => { e.preventDefault(); box.classList.remove("over"); add(e.dataTransfer.files); };
  });

  const names = key => files[key].length ? files[key].map(x => x.name).join(", ") : "Not added, to be sent later";
  const rows = () => [
    [0, "Name", f.fullname.value.trim()], [0, "Phone or WhatsApp", f.phone.value.trim()], [0, "Email", f.email.value.trim() || "Not given"],
    [1, "Course", f.course.value.trim() || "Not sure, please advise me"], [1, "Where", f.place.value],
    [1, "Finished so far", f.finished.value], [1, "Scholarship check", f.scholarship.checked ? "Yes" : "No"],
    ...(f.note.value.trim() ? [[1, "Message", f.note.value.trim()]] : []),
    [2, "Passport or NIC", names("identity")], [2, "Results sheet", names("results")]
  ];
  const table = (el, only) => el.replaceChildren(...rows().filter(r => only === undefined || r[0] === only).flatMap(r => [text("dt", r[1]), text("dd", r[2])]));
  const go = (n, focus = true) => {
    step = n;
    parts.forEach((p, i) => { p.hidden = i !== n; });
    marks.forEach((m, i) => { m.classList.toggle("ok", i < n); if (i === n) m.setAttribute("aria-current", "step"); else m.removeAttribute("aria-current"); });
    if (n === 3) $$(".check dl", f).forEach((dl, i) => table(dl, i));
    if (focus) { $("legend", parts[n]).focus({ preventScroll: true }); (innerWidth <= 900 ? $("#steps") : f).scrollIntoView({ block: "start" }); }
  };
  $$("[data-go]", f).forEach(b => b.onclick = () => go(+b.dataset.go));

  const finish = sent => {
    f.hidden = true; $("#steps").hidden = true; $("#app-preview").hidden = true; done.hidden = false;
    $("h2", done).textContent = sent ? "Application sent" : "This is a preview";
    $(".done-text", done).textContent = sent
      ? "A student counsellor will contact you during office hours, Monday to Friday, 9:00 am to 5:00 pm."
      : "Nothing was sent, and your documents did not leave this device. When the website goes online, the academy will receive this email:";
    $(".mail", done).hidden = sent;
    $("#again").hidden = sent;
    if (!sent) {
      $(".mail-top", done).textContent = `New application: ${f.fullname.value.trim()}${f.course.value.trim() ? `, ${f.course.value.trim()}` : ""}`;
      table($(".mail dl", done));
      $("#app-wa").href = waLink("Hello, I would like to apply.\n" + rows().filter(r => r[0] < 2).map(r => `${r[1]}: ${r[2]}`).join("\n"));
    }
    $("#app-wa-box").hidden = sent;
    $("h2", done).focus({ preventScroll: true });
    done.scrollIntoView({ block: "start" });
  };
  $("#again").onclick = () => { done.hidden = true; f.hidden = false; $("#steps").hidden = false; $("#app-preview").hidden = false; go(3); };

  f.onsubmit = async e => {
    e.preventDefault();
    const wrong = $$("input, select, textarea", parts[step]).find(x => !x.checkValidity());
    if (wrong) return wrong.reportValidity();
    if (step < 3) return go(step + 1);
    if (!SITE.applyUrl) return finish(false);
    const body = new FormData(), send = $("#send"), problem = $("#app-problem");
    rows().slice(0, -2).forEach(r => body.append(r[1], r[2]));
    files.identity.forEach(x => body.append("identity", x));
    files.results.forEach(x => body.append("results", x));
    send.disabled = true; send.textContent = "Sending"; problem.textContent = "";
    try {
      const r = await fetch(SITE.applyUrl, { method: "POST", body });
      if (!r.ok) throw new Error(r.status);
      finish(true);
    } catch {
      problem.textContent = `Your application was not sent. Check your internet connection and try again, or call ${SITE.phone}.`;
    }
    send.disabled = false; send.textContent = "Send application";
  };
  go(0, false);
}

/* Country pages: a question that opens in WhatsApp, already written */
if ($("#ask")) $("#ask").onsubmit = e => {
  e.preventDefault();
  window.open(waLink(`Hello, I would like to study ${e.target.subject.value.trim()} in ${e.target.dataset.country}. What are my options?`), "_blank", "noopener");
};
if ($("#questions")) $("#questions").innerHTML = QUESTIONS.map(x => `<details><summary>${x.q}</summary><p>${x.a}</p></details>`).join("");

/* Motion. The site behaves like a pop-up book: sections lie flat on the page and stand up as they are scrolled into view,
   and cards flip up. Without this part everything is simply visible. */
else {
  const root = document.documentElement, hover = matchMedia("(hover:hover)").matches;
  /* headlines come in by the word */
  const heads = $$("#main h1:not(:has(.become)), #main h2:not(.sr):not([tabindex])").filter(h => h.textContent.trim());
  heads.forEach(h => { const t = h.textContent.trim(); h.setAttribute("aria-label", t); h.innerHTML = t.split(/\s+/).map((w, i) => `<span class="wd" aria-hidden="true"><span style="--n:${i}">${w}</span></span>`).join(" "); h.classList.add("wait"); });
  $$(".row").slice(0, 12).forEach(x => x.classList.add("flip"));
  const flips = $$(".flip, .faces img, .lands a, .faq details, #steps li");
  flips.forEach(x => x.classList.add("down"));
  if ($("#stairs")) $("#stairs").classList.add("down");
  let queue = 0, last = 0;
  const show = new IntersectionObserver(all => {
    const t = performance.now();
    if (t - last > 200) queue = 0;
    last = t;
    all.filter(e => e.isIntersecting).forEach(e => {
      const x = e.target;
      show.unobserve(x);
      if (x.matches(".wait")) { x.classList.remove("wait"); x.classList.add("say-it"); return; }
      x.style.setProperty("--k", Math.min(queue++, 8));
      x.classList.add("up"); x.classList.remove("down");
      if (x.id !== "stairs") x.addEventListener("animationend", e => { if (e.target === x) { x.classList.remove("up"); x.style.removeProperty("--k"); } });
    });
  }, { rootMargin: "0px 0px -9% 0px" });
  [...heads, ...flips, ...$$("#stairs")].forEach(x => show.observe(x));

  document.body.insertAdjacentHTML("beforeend", '<div class="far" aria-hidden="true"></div>');
  /* keyboard users reach things before they scroll to them, and paper needs everything open */
  const openAll = within => $$(".down, .wait").filter(x => !within || x.contains(within)).forEach(x => x.classList.remove("down", "wait"));
  addEventListener("focusin", e => openAll(e.target));
  addEventListener("beforeprint", () => openAll());

  /* the pointer: turns the logo */
  const turn = $(".turn"), flight = $("#stairs");
  let px = 0, py = 0, sx = 0, sy = 0, moved = false;
  if (hover) addEventListener("pointermove", e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; if (!moved && scrollY < 220) { moved = true; requestAnimationFrame(live); } }, { passive: true });
  /* runs only while something still has to move */
  const live = () => {
    sx += (px - sx) * .09; sy += (py - sy) * .09;
    if (scrollY < 220) turn.style.transform = `rotateY(${(sx * 40).toFixed(1)}deg) rotateX(${(-sy * 24).toFixed(1)}deg)`;
    moved = Math.abs(px - sx) + Math.abs(py - sy) > .002;
    if (moved) requestAnimationFrame(live);
  };
  const mark = $(".p-mark", turn), spinMark = () => { if (!mark.spinning) { mark.spinning = true; mark.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(360deg)" }], { duration: 1300, easing: "cubic-bezier(.5,0,.15,1)" }).finished.finally(() => { mark.spinning = false; }); } };
  $(".logo").addEventListener("pointerenter", spinMark);
  $(".logo").addEventListener("focus", spinMark);
  if (hover) {
    const pull = (el, f) => {
      let box, wait = 0;
      el.addEventListener("pointerenter", () => { box = el.getBoundingClientRect(); });
      el.addEventListener("pointermove", e => { if (wait || !box) return; wait = requestAnimationFrame(() => { wait = 0; if (box) f((e.clientX - box.left) / box.width - .5, (e.clientY - box.top) / box.height - .5); }); });
      el.addEventListener("pointerleave", () => { box = null; f(0, 0); });
    };
    $$(".mark:not(.first), .tile:not(.chat), .card, .views figure, .person img, .faces img").forEach(el => { el.classList.add("tilt"); pull(el, (x, y) => { el.style.transform = x || y ? `perspective(50rem) rotateY(${(x * 16).toFixed(1)}deg) rotateX(${(-y * 14).toFixed(1)}deg) translateZ(1.4rem)` : ""; }); });
    if (flight) pull(flight, (x, y) => { flight.style.setProperty("--ry", `${(x * 9).toFixed(1)}deg`); flight.style.setProperty("--rx", `${(y * -7).toFixed(1)}deg`); });
    $$("#main .btn").forEach(el => pull(el, (x, y) => { el.style.translate = x || y ? `${(x * 14).toFixed(1)}px ${(y * 10).toFixed(1)}px` : ""; }));
  }
  /* 100% counts up when it is first seen */
  $$("[data-count]").forEach(t => new IntersectionObserver((all, io) => {
    if (!all.some(x => x.isIntersecting)) return;
    io.disconnect();
    const from = performance.now(), end = +t.dataset.count, go = now => { const k = Math.max(0, Math.min(1, (now - from) / 1500)); t.textContent = `${Math.round(end * (1 - (1 - k) ** 3))}%`; if (k < 1) requestAnimationFrame(go); };
    requestAnimationFrame(go);
  }).observe(t));
}
