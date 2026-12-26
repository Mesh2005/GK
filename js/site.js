const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const calm = document.documentElement.classList.contains("calm");
const page = document.body.dataset.page;
const query = new URLSearchParams(location.search);

/* Every photo has lighter copies (name-500.webp and so on). The browser picks the one that fits the screen.
   A photo that is not in this list is simply loaded as it is, so give a new photo a new file name. */
const COPIES = {"crest":[[240,240],[480,480],[900,900]],"logo":[[360,360],[700,700]],"abeysinghe":[[300,300],[700,522]],"chandrarajan":[[300,300],[700,700]],"kalaielan":[[300,300],[700,700]],"mathuja":[[300,300],[700,700]],"sankalpana":[[300,300],[700,700]],"wijesinghe":[[300,300],[700,700]]};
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
   Pointing at one opens a message bubble with the page itself, small. The longer the pointer rests there, the bigger it slowly gets. Pressing it jumps to the page.
   Computers have the icons down the left side, phones and tablets along the bottom, always on a gentle curve. */
const LINES = {
  phone: "M5 3.500h4l1.700 4.500-2.300 1.700a12 12 0 0 0 5.900 5.900L16 13.300l4.500 1.700v4c0 1-.7 1.500-1.500 1.500C10.500 20.500 3.500 13.500 3.500 5c0-.8.5-1.500 1.500-1.500Z"
};
const line = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${LINES[name]}"/></svg>`;
/* flat icons in two colours: class a is the main colour, b the second one, l a thin line in the colour of the tile */
const ICONS = {
  Home: '<path class="b" d="M21.500 5h4v6.500l-4-3.400Z"/><path class="a" d="M14.700 4.300a2 2 0 0 1 2.600 0l11.200 9.600c.9.800.4 2.100-.8 2.100H26v10.500a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V16H4.300c-1.200 0-1.700-1.300-.8-2.100Z"/><path class="b" d="M13 28.500V21a3 3 0 0 1 6 0v7.500Z"/>',
  "TPK Physical Academy": '<path class="a" d="M14.900 3.600a2.300 2.300 0 0 1 2.200 0l11 5.900c.6.300.9.800.9 1.400V13H3v-2.100c0-.6.3-1.100.9-1.400Z"/><path class="b" d="M6 15h4v8.500H6ZM14 15h4v8.500h-4ZM22 15h4v8.500h-4Z"/><path class="a" d="M4.500 25.500h23A1.500 1.500 0 0 1 29 27v1.500H3V27a1.500 1.500 0 0 1 1.500-1.500Z"/>',
  Courses: '<path class="a" d="M15.200 8.200C12.300 6 8.700 5.100 4.500 5A1.500 1.500 0 0 0 3 6.500v16A1.500 1.500 0 0 0 4.500 24c4 .1 7.600.9 10.700 3Z"/><path class="b" d="M16.800 8.200C19.700 6 23.300 5.100 27.500 5A1.500 1.500 0 0 1 29 6.500v16a1.500 1.500 0 0 1-1.500 1.500c-4 .1-7.600.9-10.700 3Z"/><path class="l" d="M6.500 11.200c2 .2 3.800.6 5.500 1.300M6.500 15.700c2 .2 3.800.6 5.500 1.300"/>',
  "Study Abroad": '<circle class="a" cx="14.500" cy="17.500" r="11.500"/><path class="l" d="M3 17.500h23M14.500 6c-6.500 7-6.500 16 0 23M14.500 6c6.500 7 6.500 16 0 23"/><path class="t" d="M23.500 1.500a6.500 6.500 0 0 1 6.500 6.500c0 4.500-6.500 10-6.500 10S17 12.500 17 8a6.500 6.500 0 0 1 6.500-6.500Z"/><path class="b" d="M23.500 3a5 5 0 0 1 5 5c0 3.500-5 8-5 8s-5-4.500-5-8a5 5 0 0 1 5-5Z"/><circle class="w" cx="23.500" cy="8" r="1.900"/>',
  About: '<path class="b" d="M9.500 18 7.300 29.300 16 25.500l8.700 3.800L22.500 18Z"/><circle class="a" cx="16" cy="12.500" r="9.500"/><path class="w" d="m16 6.700 1.800 3.700 4 .5-3 2.800.8 4-3.600-2-3.600 2 .8-4-3-2.800 4-.5Z"/>',
  Staff: '<circle class="b" cx="22.500" cy="11" r="4.500"/><path class="b" d="M20.500 27.500H28a2 2 0 0 0 2-2.200c-.5-4.800-3.200-7.800-7.500-7.800-1.500 0-2.800.4-3.900 1Z"/><circle class="t" cx="12" cy="10" r="7"/><path class="t" d="M0 28.500C0 21 4.500 16 12 16s12 5 12 12.500Z"/><circle class="a" cx="12" cy="10" r="5.500"/><path class="a" d="M4 27.500a2 2 0 0 1-2-2.300C2.700 20.300 6.400 17.500 12 17.500s9.300 2.800 10 7.700a2 2 0 0 1-2 2.300Z"/>',
  Contact: '<path class="b" d="M14 12h12.500a3.500 3.500 0 0 1 3.500 3.500v6a3.500 3.500 0 0 1-3 3.500v4.500L21.500 25H14a3.500 3.500 0 0 1-3.500-3.500v-6A3.500 3.500 0 0 1 14 12Z"/><path class="t" d="M6 2h13.500a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-6L5.500 25.500V19A5 5 0 0 1 1 14V7a5 5 0 0 1 5-5Z"/><path class="a" d="M6 3.500h13.500A3.500 3.500 0 0 1 23 7v7a3.500 3.500 0 0 1-3.500 3.500H13L7 22.500v-5H6A3.500 3.500 0 0 1 2.500 14V7A3.500 3.500 0 0 1 6 3.500Z"/><path class="w" d="M7 9.200a1.500 1.500 0 1 1 0 2.600 1.500 1.500 0 0 1 0-2.600ZM12 9.200a1.500 1.500 0 1 1 0 2.600 1.500 1.500 0 0 1 0-2.600ZM17 9.200a1.500 1.500 0 1 1 0 2.600 1.500 1.500 0 0 1 0-2.600Z"/>',
  Apply: '<path class="a" d="M7.500 3h10.300a2 2 0 0 1 1.400.6l5.200 5.200c.4.400.6.900.6 1.400V26.500a2.500 2.500 0 0 1-2.500 2.500h-15A2.500 2.500 0 0 1 5 26.500v-21A2.500 2.500 0 0 1 7.500 3Z"/><path class="l" d="M9.500 11h7M9.500 16h6"/><path class="t" d="m25.500 11.500 5.500 5.500L19.500 28.500l-7.500 2 2-7.500Z"/><path class="b" d="m25.700 13.700 3.100 3.100a1 1 0 0 1 0 1.400l-9.700 9.700-4.600 1.100 1.100-4.600 9.700-9.700a.3.300 0 0 1 .4-1Z"/>'
};
const icon = name => `<svg class="flat" viewBox="0 0 32 32" aria-hidden="true">${ICONS[name]}</svg>`;
/* the countries belong to the Study Abroad icon */
const ITEMS = PAGES.filter(p => !p.inside);
const itemOf = file => { const p = PAGES.find(p => p.page === file); return p && (p.inside ? ITEMS.find(x => x.name === "Study Abroad") : p); };
const here = p => p === itemOf(page);
/* the logo is a solid object: each part is a stack of thin slices, dark at the sides and in its own colour at the front */
const solid = (part, slices) => `<span class="part p-${part}">${Array.from({ length: slices }, (_, i) => `<img src="assets/img/logo-${part}-${i && i < slices - 1 ? "side" : "front"}.webp" alt="" style="--z:${i - (slices - 1) / 2}">`).join("")}</span>`;
const LOGO = `<a class="logo" href="index.html" aria-label="The Pacific Kalvin Academy, home"><span class="turn"><span class="sway">${solid("mark", 13)}${solid("name", 4)}${solid("line", 4)}</span></span></a>`;
$("#header").innerHTML = `${LOGO}
  <div class="side"><a class="kept" href="courses.html?saved=1" hidden></a><button class="lamp"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="rays" d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M4.600 19.400l2.100-2.100M17.300 6.700l2.100-2.100"/><circle class="disc" cx="12" cy="12" r="4.600"/><path class="moon" d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z"/></svg></button><a class="call" href="${SITE.phoneLink}">${line("phone")}<span>${SITE.phone}</span></a></div>
  <nav class="dock" aria-label="Main">${ITEMS.map((p, i) => {
    return `<a class="dot${here(p) ? " here" : ""}${p.name === "Apply" ? " apply" : ""}" style="--i:${i};--a:${Math.sin(Math.PI * (i + .5) / ITEMS.length).toFixed(3)}" href="${p.page}" aria-label="${p.name}"${p.page === page ? ' aria-current="page"' : ""}><i>${icon(p.name)}</i></a>`;
  }).join("")}</nav>`;
saved.show();

/* Light and dark. White is the default; the choice is kept in this browser. The new colours spread from the button in a circle */
{
  const root = document.documentElement, b = $(".lamp"), isDark = () => root.classList.contains("dark");
  const label = () => { b.setAttribute("aria-label", isDark() ? "Switch to light colours" : "Switch to dark colours"); $('meta[name="theme-color"]').content = isDark() ? "#071c25" : "#ffffff"; };
  label();
  b.onclick = () => {
    const turn = () => {
      root.classList.toggle("dark"); label();
      try { localStorage.setItem("tpk-dark", isDark() ? 1 : ""); } catch {}
      $$(".shots iframe").forEach(x => x.contentWindow.postMessage({ tpk: "dark", on: isDark() }, "*"));
    };
    if (calm || !document.startViewTransition) return turn();
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("dimming");
    const v = document.startViewTransition(turn);
    v.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 700, easing: "cubic-bezier(.5,0,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
    v.finished.finally(() => root.classList.remove("dimming"));
  };
}
{
  const root = document.documentElement, dock = $(".dock"), dots = $$(".dot");
  let busy = false, tuck = 0;
  const isOut = () => dock.classList.contains("out");

  /* The message bubble: one for all icons. It opens beside the icon under the pointer, with its tail on that icon, and holds
     the page itself, small: first a picture of it, then the live page. When the pointer rests on the icon or moves into the bubble,
     it grows until it nearly fills the screen, and the mouse wheel scrolls the page inside */
  document.body.insertAdjacentHTML("beforeend", `<div class="cloud" aria-hidden="true"><div class="frame"><div class="shots">${ITEMS.map(p => `<img alt="" data-src="assets/pages/${p.page.replace(".html", ".webp")}">`).join("")}</div></div></div>`);
  const cloud = $(".cloud"), frame = $(".frame", cloud), shots = $(".shots", cloud), pics = $$("img", cloud);
  let told = -1, soon = 0, gone = 0, swell = 0, fit = {}, lives = [];
  const live = () => lives.find(x => x.k === told);
  const send = (x, m) => x && x.el.contentWindow?.postMessage(m, "*");
  const hush = () => { clearTimeout(soon); clearTimeout(gone); clearTimeout(swell); gone = 0; told = -1; cloud.classList.remove("on"); };
  /* icons move a little under the pointer, so it only counts as gone when it is off the whole row of icons */
  let at = [0, 0];
  addEventListener("pointermove", e => { at = [e.clientX, e.clientY]; }, { passive: true, capture: true });
  const onDock = () => { const r = dock.getBoundingClientRect(); return dock.matches(":hover") || at[0] > r.left - 12 && at[0] < r.right + 12 && at[1] > r.top - 12 && at[1] < r.bottom + 12; };
  const leave = () => { clearTimeout(soon); if (!gone && !busy) gone = setTimeout(() => { gone = 0; if (told >= 0 && onDock() && !busy) leave(); else hush(); }, 420); };
  const grow = () => { clearTimeout(swell); if (told >= 0) cloud.classList.add("grow"); };
  const tell = k => {
    if (busy || k === told) return;
    told = k; clearTimeout(swell);
    pics.forEach((x, i) => { if (!x.src) x.src = x.dataset.src; x.classList.toggle("on", i === k); });
    /* the live page. The last three stay ready */
    let me = live();
    if (!me) {
      const el = document.createElement("iframe");
      el.name = "tpk-look"; el.tabIndex = -1; el.title = ITEMS[k].name; el.src = ITEMS[k].page;
      shots.append(el); me = { k, el, y: 0, ready: false };
    }
    lives = [...lives.filter(x => x !== me), me];
    while (lives.length > 3) lives.shift().el.remove();
    lives.forEach(x => { x.el.classList.toggle("on", x === me); });
    send(me, { tpk: "top" }); me.y = 0;
    const d = dots[k], under = getComputedStyle(dock).display === "flex", rem = parseFloat(getComputedStyle(root).fontSize), box = dock.getBoundingClientRect(), W = innerWidth, H = innerHeight, pad = rem * .55;
    /* the place of the icon at rest: it may still be on its way */
    const x = box.left + d.offsetLeft + d.offsetWidth / 2, y = box.top + d.offsetTop + d.offsetHeight / 2;
    const start = under ? 12 : x + d.offsetWidth / 2 + rem * 3.4, floor = under ? y - d.offsetHeight / 2 - rem * 2.6 : H;
    /* z: how much smaller than the screen the grown page is. The page inside is laid out exactly as on the screen */
    const z = Math.min(.86, (W - start - 28 - pad * 2) / W, (floor - 24 - pad * 2) / H), w = W * z + pad * 2, h = H * z + pad * 2, s = Math.min(1, Math.min(rem * 31, W * .5) / w);
    const left = under ? (W - w) / 2 : start, top = under ? floor - h : (H - h) / 2;
    const sx = under ? Math.max(12, Math.min(W - w * s - 12, x - w * s / 2)) - left : 0, sy = under ? h - h * s : Math.max(12, Math.min(H - h * s - 12, y - rem * 1.5)) - top;
    fit = { left, top, pad, z };
    cloud.classList.remove("grow");
    cloud.classList.toggle("under", under); cloud.classList.toggle("low", !under && y - top - sy > rem * 1.6);
    for (const [n, v] of Object.entries({ left, top, width: w, height: h })) cloud.style[n] = `${v}px`;
    for (const [n, v] of Object.entries({ tip: `${under ? x - left : y - top}px`, sx: `${sx}px`, sy: `${sy}px`, s, pad: `${pad}px`, z, pw: `${W}px`, ph: `${H}px`, round: `${1.7 / s}rem` })) cloud.style.setProperty(`--${n}`, v);
    cloud.classList.add("on");
    if (!calm) frame.animate([{ transform: under ? `translate(${x - left}px,${h}px) scale(.03)` : `translate(${-rem * 3}px,${y - top}px) scale(.03)`, opacity: 0 }, { opacity: 1, offset: .5 }, { transform: `translate(${sx}px,${sy}px) scale(${s})` }], { duration: 360, easing: "cubic-bezier(.3,1.25,.5,1)" });
    swell = setTimeout(grow, 750);
  };
  dots.forEach((d, k) => {
    d.addEventListener("pointerenter", e => { if (e.pointerType === "touch") return; clearTimeout(gone); gone = 0; clearTimeout(soon); soon = setTimeout(() => tell(k), told < 0 ? 60 : 130); });
    d.addEventListener("pointerleave", leave);
    d.addEventListener("focus", () => { if (d.matches(":focus-visible")) tell(k); });
    d.addEventListener("blur", leave);
  });
  cloud.addEventListener("pointerenter", () => { clearTimeout(gone); gone = 0; clearTimeout(soon); grow(); });
  cloud.addEventListener("pointerleave", leave);
  addEventListener("keydown", e => { if (e.key === "Escape") hush(); });
  /* the wheel belongs to the page in the bubble, also while the pointer is still on the icon */
  for (const el of [dock, cloud]) el.addEventListener("wheel", e => { if (told < 0) return; e.preventDefault(); grow(); send(live(), { tpk: "by", y: e.deltaY * (e.deltaMode === 1 ? 32 : 1) }); }, { passive: false });
  /* what the live page tells: it is ready, how far it is scrolled, or that it was pressed */
  addEventListener("message", e => {
    const x = lives.find(x => x.el.contentWindow === e.source), m = e.data;
    if (!x || !m) return;
    if (m.tpk === "ready") { x.ready = true; x.el.classList.add("ready"); }
    if (m.tpk === "at") x.y = +m.y || 0;
    if (m.tpk !== "press" || x.k !== told) return;
    x.y = +m.y || 0;
    const file = /^([\w-]+\.html)(?:\?[\w=&%+.-]*)?$/.exec(m.href || ""), p = file && itemOf(file[1]);
    if (p && file[1] !== ITEMS[told].page) { const b = x.el.getBoundingClientRect(); jump(m.href, p, b.left + m.x * b.width, b.top + m.up * b.height); } else press();
  });

  /* Home stands alone. Pointing at it (or tapping it, or reaching it with the Tab key) makes the other icons jump out;
     they go back behind it when the pointer leaves or the page is tapped */
  const spread = on => { clearTimeout(tuck); tuck = 0; dock.classList.toggle("out", on); root.classList.toggle("spread", on); if (!on) hush(); };
  const later = ms => { if (!tuck) tuck = setTimeout(() => { tuck = 0; if (!busy && !$(".dot:focus-visible", dock)) spread(false); }, ms); };
  dots[0].addEventListener("pointerenter", e => { if (e.pointerType === "touch") return; spread(true); pics.forEach(x => { if (!x.src) x.src = x.dataset.src; }); });
  dock.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) spread(true); });
  dock.addEventListener("focusout", () => later(200));
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch" || !isOut()) return;
    const r = dock.getBoundingClientRect(), near = e.target.closest?.(".dot, .cloud") || e.clientX > r.left - 40 && e.clientX < r.right + 70 && e.clientY > r.top - 40 && e.clientY < r.bottom + 40;
    if (near) { clearTimeout(tuck); tuck = 0; } else later(450);
  }, { passive: true });
  addEventListener("pointerdown", e => { if (isOut() && !dock.contains(e.target) && !cloud.contains(e.target)) later(60); }, { passive: true });
  /* the first page of a visit shows once what is behind Home */
  try { if (!sessionStorage.getItem("tpk-dock")) { sessionStorage.setItem("tpk-dock", 1); setTimeout(() => { if (!isOut()) { spread(true); later(2600); } }, 1300); } } catch {}

  /* The jump: the icon leaps to the middle of the screen while its colour spreads over the page. The next page starts
     under that colour, and the icon drops back to its place as the colour closes up */
  const sheet = p => { const x = document.createElement("div"); x.className = `hop${p.name === "Apply" ? " apply" : ""}`; x.innerHTML = `<div class="ink"></div><i>${icon(p.name)}</i>`; document.body.append(x); return x; };
  const centre = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const jump = (url, p, x, y) => {
    if (busy) return;
    if (calm) { location.href = url; return; }
    busy = true;
    hush();
    const s = sheet(p), i = $("i", s), dx = x - innerWidth / 2, dy = y - innerHeight / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    try { sessionStorage.setItem("tpk-jump", p.name); } catch {}
    const ink = $(".ink", s).animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${far}px at ${x}px ${y}px)` }], { duration: 430, delay: 70, easing: "cubic-bezier(.5,0,.3,1)", fill: "both" });
    i.animate([
      { transform: `translate(${dx}px,${dy}px) scale(.45,.38)`, easing: "cubic-bezier(.2,.7,.4,1)" },
      { transform: `translate(${dx * .4}px,${dy * .5 - innerHeight * .16}px) scale(.95) rotate(${dx < 0 ? 14 : -14}deg)`, offset: .55, easing: "cubic-bezier(.5,0,.7,1)" },
      { transform: "none" }], { duration: 500, fill: "both" });
    ink.finished.then(() => { location.href = url; setTimeout(() => { s.remove(); busy = false; try { sessionStorage.removeItem("tpk-jump"); } catch {} }, 6000); });
  };
  /* A click while the bubble is open: the bubble jumps, then opens out until the page in it fills the screen. The real page
     then takes its place at the same height, so nothing seems to change (`tpk-open` holds a picture only if the live page was not ready) */
  const openUp = k => {
    if (busy) return;
    const p = ITEMS[k], x = live(), y = x?.ready ? x.y : 0;
    const go = () => { if (p.page === page && !location.search) { reset(); spread(false); scrollTo({ top: y, behavior: "instant" }); } else { location.href = p.page; setTimeout(reset, 6000); } };
    if (p.page !== page || location.search) try { sessionStorage.setItem("tpk-open", x?.ready ? "" : pics[k].dataset.src); sessionStorage.setItem("tpk-y", y); } catch {}
    if (calm) return go();
    busy = true; clearTimeout(soon); clearTimeout(gone); clearTimeout(swell); clearTimeout(tuck);
    const now = getComputedStyle(frame).transform, from = now === "none" ? "matrix(1, 0, 0, 1, 0, 0)" : now, up = parseFloat(getComputedStyle(root).fontSize) * 2.4, S = 1 / fit.z;
    cloud.classList.add("going");
    frame.animate([{ transform: from, easing: "cubic-bezier(.2,.7,.4,1)" }, { transform: `translateY(${-up}px) rotate(-1.4deg) ${from}`, offset: .5, easing: "cubic-bezier(.6,0,.8,.5)" }, { transform: from }], { duration: 340, fill: "forwards" }).finished.then(() => {
      shots.animate([{ borderRadius: getComputedStyle(shots).borderRadius }, { borderRadius: "0px" }], { duration: 480, fill: "forwards" });
      return frame.animate([{ transform: from }, { transform: `matrix(${S}, 0, 0, ${S}, ${-fit.left - fit.pad * S}, ${-fit.top - fit.pad * S})` }], { duration: 520, easing: "cubic-bezier(.55,0,.15,1)", fill: "forwards" }).finished;
    }).then(go, () => {});
  };
  const press = () => { if (told >= 0) openUp(told); };
  const reset = () => { $$(".hop").forEach(x => x.remove()); [frame, shots].forEach(el => el.getAnimations().forEach(x => x.cancel())); cloud.classList.remove("going"); busy = false; hush(); try { sessionStorage.removeItem("tpk-jump"); sessionStorage.removeItem("tpk-open"); sessionStorage.removeItem("tpk-y"); } catch {} };
  try {
    const y = +sessionStorage.getItem("tpk-y"), to = () => scrollTo({ top: y, behavior: "instant" });
    if (y && root.classList.contains("came")) addEventListener("DOMContentLoaded", () => { to(); requestAnimationFrame(to); });
    if (!root.classList.contains("look")) { sessionStorage.removeItem("tpk-open"); sessionStorage.removeItem("tpk-y"); }
  } catch {}
  if (root.classList.contains("opening")) {
    const end = () => { root.classList.add("opened"); setTimeout(() => root.classList.remove("opening", "opened"), 480); };
    Promise.race([document.fonts.ready, new Promise(ok => setTimeout(ok, 500))]).then(() => setTimeout(end, 120));
  }
  let from = "";
  try { from = sessionStorage.getItem("tpk-jump") || ""; sessionStorage.removeItem("tpk-jump"); } catch {}
  if (from) {
    const p = ITEMS.find(x => x.name === from) || ITEMS[0], s = sheet(p), ink = $(".ink", s), i = $("i", s);
    ink.style.clipPath = "none";
    setTimeout(() => s.remove(), 1800);
    root.classList.remove("landing");
    const [x, y] = centre(dots[0]), dx = x - innerWidth / 2, dy = y - innerHeight / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    requestAnimationFrame(() => requestAnimationFrame(() => {
      i.animate([
        { transform: "none", easing: "cubic-bezier(.4,0,.6,1)" },
        { transform: "scale(1.16,.82) translateY(8%)", offset: .16, easing: "cubic-bezier(.2,.7,.4,1)" },
        { transform: `translate(${dx * .4}px,${dy * .5 - innerHeight * .14}px) scale(.8) rotate(-12deg)`, offset: .58, easing: "cubic-bezier(.5,0,.8,.6)" },
        { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: 1, offset: .96 }, { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: 0 }], { duration: 640, fill: "both" });
      ink.animate([{ clipPath: `circle(${far}px at ${x}px ${y}px)` }, { clipPath: `circle(0px at ${x}px ${y}px)` }], { duration: 480, delay: 130, easing: "cubic-bezier(.6,0,.3,1)", fill: "both" }).finished.then(() => setTimeout(() => s.remove(), 60));
      $("i", dots[0]).animate([{ scale: 1 }, { scale: 1.3 }, { scale: .92 }, { scale: 1 }], { duration: 420, delay: 610 });
    }));
  }

  /* pressing an icon jumps to the page */
  const plain = e => !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button);
  dots.forEach((d, k) => {
    const p = ITEMS[k];
    d.onclick = e => {
      if (!plain(e)) return;
      e.preventDefault();
      if (!k && !isOut()) return spread(true);
      if (p.page === page && told !== k) { spread(false); scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); return; }
      if (told === k && cloud.classList.contains("on") && getComputedStyle(cloud).display !== "none") openUp(k); else jump(p.page, p, ...centre($("i", d)));
    };
  });
  cloud.onclick = press;
  /* every other link to a page of this site jumps too, from the place that was pressed */
  addEventListener("click", e => {
    const a = e.target.closest?.("a[href]");
    if (!a || e.defaultPrevented || !plain(e) || a.target || a.hasAttribute("download")) return;
    const file = a.getAttribute("href").match(/^([\w-]+\.html)(?:[?].*)?$/), p = file && itemOf(file[1]);
    if (!p) return;
    e.preventDefault();
    if (a.getAttribute("href") === page && !location.search) { scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); return; }
    const [x, y] = e.clientX || e.clientY ? [e.clientX, e.clientY] : centre(a);
    jump(a.href, p, x, y);
  });
  /* coming back with the browser's back button */
  addEventListener("pageshow", e => { if (!e.persisted) return; reset(); root.classList.remove("landing", "opening", "opened"); spread(false); });
}
$("#footer").innerHTML = `<div class="foot">${LOGO}
  <div><h2>Academy</h2>${PAGES.filter(p => !["Home", "Study Abroad"].includes(p.name) && !p.inside).map(p => `<a href="${p.page}">${p.name}</a>`).join("")}</div>
  <div><h2><a href="study-abroad.html">Study Abroad</a></h2>${COUNTRIES.map(c => `<a href="${c.page}">${c.name}</a>`).join("")}</div>
  <div><h2>Talk to us</h2><a href="${SITE.phoneLink}">${SITE.phone}</a><a href="https://wa.me/${SITE.whatsapp}">WhatsApp</a><p>${SITE.hours.replace(/ (am|pm)/g, "&nbsp;$1")}</p></div></div>
  <p class="legal"><img ${pic("assets/img/crest.png", "4rem")} alt="">The Pacific Kalvin Academy is part of GK Vector Prime Enterprises Pvt Ltd.</p>`;
/* Chat with Agent: a chat box that answers by keyword, only with what is written in data.js. Anything else goes to WhatsApp */
{
  document.body.insertAdjacentHTML("beforeend", `<button class="btn wa" aria-expanded="false" aria-controls="agent">Chat with Agent</button>
    <section class="agent" id="agent" role="dialog" aria-label="Chat with Agent" hidden>
      <header><div><h2>Chat with Agent</h2><p>Automatic answers. For a person, use WhatsApp.</p></div><button class="shut" aria-label="Close the chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></header>
      <div class="talk" role="log" tabindex="0" aria-label="Messages"></div>
      <form><label class="sr" for="agent-q">Your question</label><input id="agent-q" autocomplete="off" maxlength="160" placeholder="Try nursing or Dubai"><button class="btn">Ask</button></form>
      <a class="btn to-wa" target="_blank" rel="noopener">Continue on WhatsApp</a>
    </section>`);
  const open = $(".wa"), box = $("#agent"), talk = $(".talk", box), form = $("form", box), q = $("#agent-q"), person = $(".to-wa", box);
  const NOT = new Set("a an the i im am is are was be do does did can could would will want wants need like to for of in on at and or with about me my you your u we our us it's its what whats which who how when where why there have has get take study studying learn course courses class classes program programs programme programmes degree degrees tell show find give please pls any some all more information info details university universities college from this that offer available after".split(" "));
  const SAME = { it: "computing", ict: "computing", computer: "computing", computers: "computing", computing: "computing", nurse: "nursing", nurses: "nursing", manager: "management", teacher: "childhood", teaching: "childhood", kids: "childhood", children: "childhood", preschool: "childhood", montessori: "childhood", ai: "artificial intelligence", doctor: "mbbs", medicine: "mbbs", medical: "medic", phd: "ph.d", bsc: "b.sc", msc: "m.sc", masters: "master", bachelors: "bachelor", doctorate: "doctorate", hacking: "security", cybersecurity: "cyber", marketing: "marketing", bba: "bba", engineer: "engineering", pharmacist: "pharm", pharmacy: "pharm", accountant: "account", accounting: "account", certificates: "certificate", diplomas: "diploma" };
  const link = (text, url) => ({ text, url }), human = "Use the WhatsApp button below and a counsellor will answer you.";
  const hay = c => `${c.name} ${/\bIT\b|Comput|CSE|Information/.test(c.name) ? "computing" : ""} ${c.level || ""} ${c.about || ""}`.toLowerCase();
  const reply = raw => {
    const t = ` ${raw.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9.\s]/g, " ").replace(/\.(?=\s|$)/g, "").replace(/\s+/g, " ").trim()} `;
    const says = (...w) => w.some(x => new RegExp(`\\b(?:${x})\\b`).test(t));
    const land = COUNTRIES.find(c => t.includes(` ${c.name.toLowerCase()} `)) || (says("america", "american", "united states") ? COUNTRIES.find(c => c.name === "USA") : says("uae", "emirates") ? COUNTRIES.find(c => c.name === "Dubai") : null);
    const uni = BOOKS.find(b => b.place === "India" && says(b.short.toLowerCase()) );
    if (says("fees?", "prices?", "pricing", "costs?", "how much", "payments?", "pay", "installments?", "instalments?")) return { say: `Fees depend on the course and the level. ${human}` };
    if (says("scholarships?", "financial", "discounts?")) return { say: QUESTIONS[2].a };
    if (says("visas?", "accommodation", "hostels?", "loans?", "ielts")) return { say: `That depends on the country and on you. ${human}` };
    if (says("documents?", "nic", "passport", "how to apply", "how do i apply", "apply", "application", "register", "enrol", "enroll", "admission")) return { say: `${QUESTIONS[3].a} The form takes three short steps.`, links: [link("Start your application", "apply.html")] };
    if (says("levels?", "a l", "o l", "after al", "after ol", "qualified", "eligible", "eligibility", "requirements?", "start at")) return { say: QUESTIONS[1].a, links: [link("Ask a counsellor", "contact.html")] };
    if (says("phone", "call", "number", "contact", "whatsapp", "email", "hours", "open", "opening")) return { say: `Call ${SITE.phone}, ${SITE.hours}, or send a message on WhatsApp.`, links: [link("Contact page", "contact.html")] };
    if (says("address", "location", "located", "office", "branch", "visit")) return { say: `Our counsellors can tell you where to come. ${human}`, links: [link("Contact page", "contact.html")] };
    if (says("accredit\\w*", "recogni\\w*", "ugc", "approved", "genuine", "valid")) return { say: "The About page shows our accreditations and recognitions.", links: [link("Accreditations and recognitions", "about.html#recognition")] };
    if (says("staff", "team", "lecturers?", "ceo", "director", "founder", "counsell?ors?")) return { say: "You can meet the team on the Staff page.", links: [link("Staff", "staff.html")] };
    if (says("agent", "human", "person", "someone", "real")) return { say: `These answers are automatic. ${human}` };

    /* countries without a page of their own. "UK" alone may also mean a UK diploma, so that is asked about further down */
    const ask4 = c => ({ say: `A counsellor can go through your options in ${c.name === "United Kingdom" || c.name === "Netherlands" ? "the " : ""}${c.name}. ${human}`, links: [link(`About ${c.name}`, landUrl(c)), link("See all countries", "study-abroad.html#countries")] });
    const other = LANDS.find(c => !c.page && says(c.name.toLowerCase()));
    if (other) return ask4(other);
    /* a subject area with no course on this site yet, such as law */
    const bare = AREAS.find(x => x.also && says(x.also) && !COURSES.some(c => x.match.test(c.name)));
    if (bare) return { say: `${bare.name} is one of our subject areas. ${human}`, links: [link("See all subject areas", "courses.html#subjects")] };

    /* courses: what is left of the message once the small words, the country and the university are out */
    const skip = new Set([...NOT, ...(land ? [land.name.toLowerCase(), "america", "american", "united", "states", "uae", "emirates"] : []), ...(uni ? `${uni.name} ${uni.short}`.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/) : [])]);
    const keys = t.trim().split(" ").filter(w => w && (w === "it" || !skip.has(w))).map(w => SAME[w] || w);
    const pool = COURSES.filter(c => (!land || c.place === land.name) && (!uni || c.university === uni.name));
    const at = keys.map(k => new RegExp(`(?:^|[^a-z])${k.replace(/[.]/g, "\\.")}`));
    const hits = keys.length ? pool.filter(c => at.every(x => x.test(hay(c)))) : [];
    if (hits.length) {
      const named = c => at.every(x => x.test(c.name.toLowerCase())), list = [...hits].sort((a, b) => named(b) - named(a)), few = [];
      list.forEach(c => { if (few.length < 4 && !few.some(x => x.name === c.name)) few.push(c); });
      const from = c => c.university || (c.place === "Online" ? "TPK Physical Academy" : c.place);
      const more = land ? link(`Study in ${land.name}`, land.page) : link("Search all courses", "courses.html");
      return { say: `I found ${hits.length} ${hits.length === 1 ? "course" : "courses"}${uni ? ` at ${uni.name}` : land ? ` in ${land.name}` : ""}.${hits.length > few.length ? " Here are some of them." : ""}`, links: [...few.map(c => ({ ...link(c.name, `courses.html?find=${encodeURIComponent(c.name)}`), small: from(c) })), ...(hits.length > few.length ? [more] : [])] };
    }
    const near = LANDS.find(c => c.also && says(c.also));
    if (near) return ask4(near);
    const field = !land && !uni && AREAS.find(a => a.also && says(a.also));
    if (field) return { say: `${field.name} is one of our subject areas. ${human}`, links: [link("See all subject areas", "courses.html#subjects")] };
    if (uni) return { say: uni.about, links: [link(`See its ${pool.length} courses`, "study-in-india.html")] };
    if (land) {
      const n = pool.length, unis = [...new Set(pool.map(c => c.university).filter(Boolean))];
      if (keys.length && n) return { say: `I found no course like that in ${land.name}, but we have ${n} others there.`, links: [link(`See ${land.name}`, land.page)] };
      return n ? { say: `We have ${n} courses for ${land.name}${unis.length > 1 ? ` at ${unis.length} universities: ${BOOKS.filter(b => b.place === land.name).map(b => b.short).join(", ")}` : ""}.`, links: [link(`See ${land.name}`, land.page)] }
        : { say: `A counsellor can tell you about studying in ${land.name}. ${human}`, links: [link(`See ${land.name}`, land.page)] };
    }
    if (says("abroad", "overseas", "foreign", "country", "countries")) return { say: `You can ask us about ${LANDS.length} countries. These have their own page.`, links: [...COUNTRIES.map(c => link(c.name, c.page)), link("See all countries", "study-abroad.html#countries")] };
    if (says("work", "working", "job", "online", "part time", "distance")) return { say: QUESTIONS[0].a, links: [link("TPK Physical Academy", "tpk-academy.html")] };
    if (says("hi", "hello", "hey", "ayubowan", "vanakkam", "good morning", "good evening", "good afternoon")) return { say: "Hello! Type a subject, a country or a question, such as nursing, Dubai or scholarships." };
    if (says("thanks", "thank", "thank you", "ok", "okay", "bye")) return { say: "You're welcome. Ask me anything else about our courses." };
    if (says("courses?", "class", "classes", "programs?", "programmes?", "degrees?", "subjects?")) return { say: `There are ${COURSES.length} courses on this site. Type a subject, such as business, or search the full list.`, links: [link("Search all courses", "courses.html")] };
    return { say: `I don't have an answer for that. ${human}`, links: [link("Search all courses", "courses.html")] };
  };
  const bubble = (cls, text) => { const p = document.createElement("p"); p.className = cls; p.textContent = text; talk.append(p); return p; };
  const down = () => talk.scrollTo({ top: talk.scrollHeight, behavior: "instant" });
  const past = () => { try { return JSON.parse(sessionStorage.getItem("tpk-chat")) || []; } catch { return []; } };
  const answer = (box, text) => {
    const a = reply(text);
    box.textContent = a.say;
    if (a.links) {
      const list = document.createElement("div"); list.className = "found";
      a.links.forEach(l => { const x = document.createElement("a"); x.href = l.url; x.textContent = l.text; if (l.small) { const m = document.createElement("small"); m.textContent = l.small; x.append(m); } list.append(x); });
      box.after(list);
    }
  };
  const ask = (text, old) => {
    bubble("mine", text);
    person.href = waLink(`Hello, I have a question: ${text}`);
    const b = bubble("reply", "");
    if (old || calm) { answer(b, text); return down(); }
    try { sessionStorage.setItem("tpk-chat", JSON.stringify([...past(), text].slice(-12))); } catch {}
    b.innerHTML = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>';
    down();
    setTimeout(() => { answer(b, text); down(); }, 550);
  };
  let begun = false;
  const show = on => {
    box.hidden = !on; open.setAttribute("aria-expanded", on); document.documentElement.classList.toggle("chatting", on);
    if (!on) return open.focus({ preventScroll: true });
    if (!begun) {
      begun = true;
      person.href = waLink("Hello, I would like to ask about a course.");
      bubble("reply", "Hello! What would you like to study, and where?");
      const tips = document.createElement("div"); tips.className = "tips";
      ["Nursing", "Computing in India", "Dubai", "Scholarships", "How to apply"].forEach(t => { const b = document.createElement("button"); b.textContent = t; b.onclick = () => ask(t); tips.append(b); });
      talk.append(tips);
      past().forEach(t => ask(t, true));
    }
    down();
    if (matchMedia("(hover: hover)").matches) q.focus({ preventScroll: true });
  };
  open.onclick = () => show(true);
  $(".shut", box).onclick = () => show(false);
  box.addEventListener("keydown", e => { if (e.key === "Escape") show(false); });
  form.onsubmit = e => { e.preventDefault(); const t = q.value.trim(); if (!t) return; q.value = ""; ask(t); };
  /* on the home page the button waits until the opening has been read. On small screens it steps aside for the footer */
  const place = () => open.classList.toggle("away", page === "index.html" && scrollY < innerHeight * .35 || innerWidth <= 900 && $("#footer").getBoundingClientRect().top < innerHeight - 80);
  addEventListener("scroll", place, { passive: true });
  place();
}

/* The staircase: every level is a solid step. The chosen step slides forward */
if ($("#stairs")) {
  const box = $("#stairs"), text = $("#step-text"), n = STEPS.length;
  box.style.setProperty("--n", n);
  box.innerHTML = `<div class="flight">${STEPS.map((l, k) => `<div class="step${k > (n - 1) / 2 ? " deep" : ""}" style="--i:${k};--k:${(k / (n - 1)).toFixed(2)}"><i class="tread"></i><i class="wallside"></i><button><b>${l.short}</b><span>${l.time || ""}</span></button></div>`).join("")}</div>`;
  const step = i => {
    const l = STEPS[i];
    $$(".step", box).forEach((x, k) => { x.classList.toggle("on", k === i); $("button", x).setAttribute("aria-pressed", k === i); });
    text.innerHTML = `<h3>${l.name}</h3><p>${l.time ? `Takes ${l.time}. ` : ""}${l.focus}</p><a class="link" href="apply.html?course=${encodeURIComponent(l.name)}">Apply for this level</a>`;
  };
  $$(".step button", box).forEach((b, k) => { b.onclick = () => step(k); });
  step(0);
}

/* Countries: names beside the globe on the home page, cards on the country pages */
const landUrl = c => c.page || `country.html?to=${encodeURIComponent(c.name)}`;
if ($("#lands")) $("#lands").innerHTML = LANDS.map(c => `<a href="${landUrl(c)}">${flag(c.name)}<span>${c.name}</span></a>`).join("");

/* A country page: the way there on the map, some facts and the other countries.
   A country without universities on this site yet has no page of its own: country.html?to=Germany */
if (page === "country.html" && !LANDS.some(l => l.name === query.get("to") && !l.page)) location.replace(LANDS.find(l => l.name === query.get("to"))?.page || "study-abroad.html#countries");
else if ($("#route")) {
  const c = LANDS.find(l => page === "country.html" ? l.name === query.get("to") : l.page === page);
  const R = Math.PI / 180, [a, b] = [[79.9, 6.9], c.at], km = 6371 * Math.acos(Math.sin(a[1] * R) * Math.sin(b[1] * R) + Math.cos(a[1] * R) * Math.cos(b[1] * R) * Math.cos((a[0] - b[0]) * R));
  const clock = new Date().toLocaleString("en-GB", { timeZone: c.zone, weekday: "long", hour: "numeric", minute: "2-digit", hour12: true });
  const mins = zone => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) / 6e4; };
  const gap = (mins(c.zone) - mins("Asia/Colombo")) / 60, hours = Math.abs(gap), h = `${Math.floor(hours) || ""}${hours % 1 ? "½" : ""} ${hours === 1 ? "hour" : "hours"}`;
  $("#route").dataset.to = c.name;
  $("#facts").innerHTML = [[`Time in ${c.city || (c.place === "Dubai" ? "Dubai" : c.name)}`, clock], ["Compared with Sri Lanka", gap ? `${h} ${gap > 0 ? "ahead" : "behind"}` : "Same time"], ["From Colombo", `About ${(Math.round(km / 100) * 100).toLocaleString("en-US")} km`], ["Language", c.speak], ["Money", c.money]].map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join("");
  $("#others").innerHTML = LANDS.filter(l => l !== c).map(l => `<a href="${landUrl(l)}">${flag(l.name)}<span>${l.name}</span></a>`).join("");
  if (page === "country.html") {
    const the = c.name === "United Kingdom" || c.name === "Netherlands" ? "the " : "", title = $("#to-name");
    document.title = `Study in ${the}${c.name} from Sri Lanka | TPK Academy`;
    title.textContent = `Study in ${the}${c.name}`;
    title.style.setProperty("--f", `${Math.min(13, 118 / Math.max(...c.name.split(" ").map(w => w.length))).toFixed(1)}vw`);
    $("#to-lead").textContent = `Thinking about ${the}${c.name}? Tell us what you want to study and a counsellor will go through your options with you.`;
    $("#ask").dataset.country = the + c.name;
    $("#to-note").textContent = `Universities and courses in ${the}${c.name} will be listed here once the academy confirms them.`;
  }
}

$$("[data-flag]").forEach(x => { x.innerHTML = flag(x.dataset.flag); });

/* The totals: every digit is a strip of numbers that rolls to its place */
$$(".totals").forEach(box => {
  box.insertAdjacentHTML("beforeend", TOTALS.map(t => {
    let k = 0;
    return `<div class="count-row"><p class="roll" role="img" aria-label="${t.number}">${[...t.number].map(x => /\d/.test(x) ? `<span class="wheel" aria-hidden="true"><span style="--to:${10 + +x};--k:${k++}">${"01234567890123456789".split("").map(d => `<i>${d}</i>`).join("")}</span></span>` : `<span aria-hidden="true">${x}</span>`).join("")}</p><p class="what"><b>${t.what}</b>${t.note ? `<small>${t.note}</small>` : ""}</p></div>`;
  }).join(""));
  if (calm) return;
  $$(".count-row", box).forEach(row => {
    row.classList.add("zero");
    const io = new IntersectionObserver(all => { if (all.some(e => e.isIntersecting)) { io.disconnect(); row.classList.remove("zero"); } }, { threshold: .35 });
    io.observe(row);
  });
});

/* Subject areas on the Courses page. Pressing one fills in the finder below */
if ($("#areas")) {
  $("#areas").innerHTML = AREAS.map((a, i) => {
    const n = COURSES.filter(c => a.match.test(c.name)).length;
    return `<li><button data-i="${i}"><b>${a.name}</b><span>${a.inside || ""}</span><em>${n ? `${n} ${n === 1 ? "course" : "courses"}` : "Ask us"}</em></button></li>`;
  }).join("");
  $("#areas").onclick = e => { const b = e.target.closest("button"); if (b) dispatchEvent(new CustomEvent("tpk-area", { detail: +b.dataset.i })); };
}

/* The globe. Routes leave Sri Lanka; the globe turns to one country after another, or to the one you point at */
if ($("#globe") && typeof LAND !== "undefined") {
  const cv = $("#globe"), g = cv.getContext("2d"), rows = $$("#lands a"), R = Math.PI / 180;
  const vec = (lon, lat) => [Math.cos(lat * R) * Math.sin(lon * R), Math.sin(lat * R), Math.cos(lat * R) * Math.cos(lon * R)];
  const mix = (a, b, t) => { const w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return a.map((v, i) => v * p + b[i] * q); };
  const small = innerWidth <= 900, dots = [];
  for (let i = 0; i < LAND.length; i += small ? 4 : 2) dots.push(vec(LAND[i] / 10, LAND[i + 1] / 10));
  const home = vec(79.9, 6.9), trips = LANDS.map(c => {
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
    if (!held && !drag && t - since > 4200) pick((now + 1) % trips.length);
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
      const fs = Math.max(14, size * .032); g.font = `700 ${fs}px "Funnel Display","Segoe UI",sans-serif`;
      const tw = g.measureText(name).width + fs * 1.3, up = y < cy || !main, ty = y + (up ? -fs * 2.2 : fs * .7), tx = Math.max(size * .08, Math.min(size * .92 - tw, x - tw / 2));
      g.fillStyle = main ? "#ff5a36" : "#fff"; g.beginPath(); g.roundRect(tx, ty, tw, fs * 1.6, fs * .8); g.fill();
      g.fillStyle = main ? "#0b2e3b" : "#0b2e3b"; g.textBaseline = "middle"; g.fillText(name, tx + fs * .65, ty + fs * .84);
    };
    trips.forEach((tr, i) => {
      const on = i === now, grow = on ? Math.min(1, Math.max(0, (t - since - 350) / 1100)) : 1, n = Math.round(40 * grow);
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

/* The story from applying to graduating: a line that draws itself through the stops while the page is scrolled */
if ($("#way")) {
  const box = $("#way"), svg = $("svg", box), [bed, ink] = $$("path", svg), ball = $("circle", svg), stops = $$("li", box);
  let len = 0, table = [], at = 0, goal = 0, raf = 0;
  const lay = () => {
    const r = box.getBoundingClientRect(), k = stops.map(x => { const b = $("i", x).getBoundingClientRect(); return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2]; });
    const d = k.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = k[i - 1], m = (y - b) * .5; return `C${a} ${b + m} ${x} ${y - m} ${x} ${y}`; }).join("");
    svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
    bed.setAttribute("d", d); ink.setAttribute("d", d);
    len = ink.getTotalLength(); ink.style.strokeDasharray = `${len} ${len}`;
    table = Array.from({ length: 161 }, (_, i) => ink.getPointAtLength(len * i / 160).y);
    stops.forEach((x, i) => { x.y = k[i][1]; });
    aim(); at = goal; put();
  };
  const aim = () => {
    const y = innerHeight * .62 - box.getBoundingClientRect().top;
    let i = table.findIndex(v => v >= y); if (i < 0) i = 160;
    goal = calm ? len : len * i / 160;
    if (!raf) raf = requestAnimationFrame(put);
  };
  const put = () => {
    raf = 0; at += (goal - at) * .16; if (Math.abs(goal - at) < .6) at = goal;
    const p = ink.getPointAtLength(at);
    ink.style.strokeDashoffset = len - at; ball.setAttribute("cx", p.x); ball.setAttribute("cy", p.y);
    stops.forEach(x => x.classList.toggle("lit", p.y >= x.y - 6));
    if (at !== goal) raf = requestAnimationFrame(put);
  };
  new ResizeObserver(lay).observe(box);
  addEventListener("scroll", aim, { passive: true });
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

/* A brochure inside a book: two pages side by side on computers, one on phones. A leaf turns over like paper.
   Only the open pages and the next ones are loaded. "Read bigger" shows one page across the screen */
const brochure = (box, b) => {
  const [dir, n] = b.brochure, name = b.title || b.name, src = i => `assets/brochures/${dir}/${String(i).padStart(2, "0")}.webp`;
  const img = i => i > 0 && i <= n ? `<img src="${src(i)}" alt="${name}, brochure page ${i}" draggable="false">` : "";
  const two = matchMedia("(min-width: 901px)"), arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"}"/></svg>`;
  box.innerHTML = `<div class="leaves" tabindex="0" role="group" aria-label="${name}: brochure"></div>
    <div class="bar"><button class="turn-to" data-d="-1" aria-label="Previous page">${arrow(-1)}</button><span role="status"></span><button class="turn-to" data-d="1" aria-label="Next page">${arrow(1)}</button>
      <button class="bigger">Read bigger</button><a class="ask-book" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about ${name}.`)}">Ask about this</a></div>`;
  const flip = $(".leaves", box), say = $(".bar span", box);
  let at = b.start || 1, busy = false;
  /* the pages lying open: [left, right], or [page] on a phone. The cover lies on the right by itself */
  const lie = i => two.matches ? (i <= 1 ? [0, 1] : [i - i % 2, i - i % 2 + 1]) : [i];
  const next = d => two.matches ? (at <= 1 ? (d > 0 ? 2 : 0) : at - at % 2 + 2 * d || 1) : at + d;
  const fits = i => i >= 1 && i <= n;
  const side = (i, cls) => `<div class="folio ${cls}${fits(i) ? "" : " blank"}">${img(i)}</div>`;
  const ahead = () => [1, -1].forEach(d => { const i = next(d); if (fits(i)) lie(i).filter(fits).forEach(x => { new Image().src = src(x); }); });
  const show = () => {
    const p = lie(at);
    flip.innerHTML = p.length > 1 ? side(p[0], "l") + side(p[1], "r") : side(p[0], "one");
    const seen = p.filter(fits);
    say.textContent = `${seen.join(" and ")} of ${n}`;
    $$(".turn-to", box).forEach(x => { x.disabled = !fits(next(+x.dataset.d)); });
    ahead();
  };
  const go = d => {
    const to = next(d);
    if (busy || !fits(to)) return;
    const old = lie(at), fresh = lie(to);
    at = to;
    if (calm || old.length < 2) { show(); if (!calm) $(".folio", flip).animate([{ transform: `perspective(70rem) rotateY(${d * 70}deg)`, opacity: .2 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,.8,.3,1)" }); return; }
    busy = true;
    /* underneath: the page that stays and the page that appears. On top: the leaf, with a page on each side */
    flip.innerHTML = side(d > 0 ? old[0] : fresh[0], "l") + side(d > 0 ? fresh[1] : old[1], "r")
      + `<div class="leafy ${d > 0 ? "r" : "l"}">${side(d > 0 ? old[1] : old[0], "front")}${side(d > 0 ? fresh[0] : fresh[1], "back")}</div>`;
    $(".leafy", flip).animate([{ transform: "rotateY(0)" }, { transform: `rotateY(${d * -180}deg)` }], { duration: 820, easing: "cubic-bezier(.45,.05,.3,1)", fill: "forwards" }).finished.then(() => { busy = false; show(); });
  };
  const read = i => {
    const d = document.createElement("dialog");
    d.className = "reading"; d.setAttribute("aria-label", `${name}: brochure`);
    d.innerHTML = `<div class="desk" tabindex="0"></div><div class="bar"><button class="turn-to" data-d="-1" aria-label="Previous page">${arrow(-1)}</button><span role="status"></span><button class="turn-to" data-d="1" aria-label="Next page">${arrow(1)}</button><button class="bigger">Close</button></div>`;
    const paper = $(".desk", d), draw = k => { if (!fits(k)) return; i = k; paper.innerHTML = img(i); paper.scrollTop = 0; $("span", d).textContent = `${i} of ${n}`; $$(".turn-to", d).forEach(x => { x.disabled = !fits(i + +x.dataset.d); }); };
    $$(".turn-to", d).forEach(x => { x.onclick = () => draw(i + +x.dataset.d); });
    d.onkeydown = e => { if (e.key === "ArrowRight") draw(i + 1); if (e.key === "ArrowLeft") draw(i - 1); };
    d.onclick = e => { if (e.target === d || e.target === paper || e.target.closest(".bigger")) d.close(); };
    d.onclose = () => { d.remove(); at = i; show(); };
    document.body.append(d); draw(i); d.showModal(); paper.focus();
  };
  $$(".turn-to", box).forEach(x => { x.onclick = () => go(+x.dataset.d); });
  $(".bigger", box).onclick = () => read(lie(at).find(fits));
  flip.onkeydown = e => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } if (e.key === "Enter") read(lie(at).find(fits)); };
  let sx = 0, sy = 0;
  flip.onpointerdown = e => { sx = e.clientX; sy = e.clientY; };
  flip.onpointerup = e => { const dx = e.clientX - sx; if (Math.abs(e.clientY - sy) > 60) return; const r = flip.getBoundingClientRect(); if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); else if (e.pointerType !== "touch") go(e.clientX > r.left + r.width / 2 ? 1 : -1); };
  two.addEventListener("change", () => { if (!busy) show(); });
  show();
};

/* The bookshelf. Every line of BOOKS is a solid book. The open one unfolds into two pages */
$$(".shelf").forEach(box => {
  const place = box.dataset.place, books = BOOKS.filter(b => b.place === place);
  const inside = b => COURSES.filter(c => c.place === place && (place === "Online" ? c.name.includes(b.name === "Early Childhood" ? "Early Childhood" : b.name === "Nursing" ? "Nurs" : b.name) && !(b.name === "Business" && c.name.includes("Childhood")) : c.university === b.name || c.level === b.name));
  const short = (c, b) => place === "USA" ? c.name.replace(/^(Professional Diploma|Mini Master's) in /, "") : place === "Dubai" ? c.name.replace("UK Diploma in ", "") : c.name;
  box.style.setProperty("--n", books.length);
  box.innerHTML = books.map((b, i) => {
    const list = inside(b), times = [...new Set(list.map(c => c.time).filter(Boolean))], same = place !== "India" && times.length === 1;
    return `<article class="book" style="--i:${i};--tall:${[100, 91, 96, 87, 94, 89, 98][i % 7]}%"><button class="spine" aria-expanded="false"><b>${b.short}</b><span>${list.length}</span></button>
      ${b.brochure ? '<div class="pages"><div class="reader"></div></div></article>' : `<div class="pages"><div class="page"><h3${/\w{13}/.test(b.name) ? ' class="long"' : ""}>${b.title || b.name}</h3><p class="at">${b.where}</p><p>${b.about}</p><a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about ${b.title || b.name}${place === "Online" ? " courses at TPK Physical Academy" : ""}.`)}">Ask about this</a></div>
      <ul class="page" tabindex="0" aria-label="${b.title || b.name}: courses">${list.map(c => `<li><a href="apply.html?course=${encodeURIComponent(c.name)}&where=${encodeURIComponent(c.place)}"><b>${short(c, b)}</b><small>${same ? "" : c.time || ""}</small></a></li>`).join("")}</ul></div></article>`}`;
  }).join("");
  const all = $$(".book", box), open = i => all.forEach((x, k) => { const on = k === i && !(x.classList.contains("on") && all.length > 1 && innerWidth <= 900); x.classList.toggle("on", on); $(".spine", x).setAttribute("aria-expanded", on); $(".pages", x).inert = !on; const paper = $(".reader:empty", x); if (on && paper) brochure(paper, books[k]); });
  all.forEach((x, i) => { $(".spine", x).onclick = () => { open(i); if (innerWidth <= 900 && x.classList.contains("on")) { const y = x.getBoundingClientRect().top; if (y < 10 || y > innerHeight * .5) scrollBy({ top: y - 80, behavior: "smooth" }); } }; $(".pages", x).inert = true; });
  if (innerWidth <= 900) { if (books.length === 1) open(0); }
  else if (calm) open(0);
  else new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { me.disconnect(); if (!$(".book.on", box)) open(0); } }, { rootMargin: "0px 0px -35% 0px" }).observe(box);
});

/* ---------- Courses: one finder, one kind of card, one window for details and comparing ---------- */
const LEVELS = ["Short course", "Certificate", "Diploma", "Bachelor's degree", "Master's degree", "Doctorate"];
const levelOf = c => {
  const n = c.name;
  if (/Mini|Short/.test(c.level || "")) return LEVELS[0];
  if (/Diploma|Midwifery|^D\. Pharm/.test(n)) return LEVELS[2];
  if (/Certificate/.test(n)) return LEVELS[1];
  if (/Ph\.D|Doctorate/.test(n)) return LEVELS[5];
  if (/\(Hons\)/.test(n)) return LEVELS[3];
  return /^(M\.|MSc|MBA|MD$|MS$|MA\b|Master|General MBA)/.test(n) ? LEVELS[4] : LEVELS[3];
};
const whereOf = c => c.place === "Online" ? "TPK Physical Academy" : c.place;
const spot = l => l.place || l.name;
/* what is chosen in the finder: { subject: number in AREAS, country, level }, each may be empty */
const fits = (c, f) => (f.subject === "" || AREAS[f.subject].match.test(c.name)) && (!f.country || c.place === f.country) && (!f.level || levelOf(c) === f.level);
const blank = () => ({ subject: "", country: "", level: "" });
/* the three questions of the finder. Choices without a course say so before they are picked */
const seeker = (box, f, changed) => {
  const opt = (v, t, now) => `<option value="${v}"${String(now) === String(v) ? " selected" : ""}>${t}</option>`;
  const draw = () => {
    const n = g => COURSES.filter(c => fits(c, { ...f, ...g })).length, tail = k => k ? ` (${k})` : " (ask us)";
    const lands = [["Online", "TPK Physical Academy"], ...LANDS.map(l => [spot(l), l.name])].map(([v, t]) => [v, t, n({ country: v })]);
    lands.sort((a, b) => !a[2] - !b[2]);
    box.innerHTML = `<label>Subject<select data-k="subject">${opt("", "Any subject", f.subject)}${AREAS.map((a, i) => opt(i, a.name + tail(n({ subject: i })), f.subject)).join("")}</select></label>
      <label>Where<select data-k="country">${opt("", "Any country", f.country)}${lands.map(([v, t, k]) => opt(v, t + tail(k), f.country)).join("")}</select></label>
      <label>Level<select data-k="level">${opt("", "Any level", f.level)}${LEVELS.map(l => opt(l, l + tail(n({ level: l })), f.level)).join("")}</select></label>`;
    $$("select", box).forEach(s => { s.classList.toggle("set", s.value !== ""); s.onchange = () => { const k = s.dataset.k; f[k] = k === "subject" && s.value !== "" ? +s.value : s.value; draw(); $(`[data-k=${k}]`, box).focus({ preventScroll: true }); changed(); }; });
  };
  draw();
  return draw;
};
const askUrl = c => waLink(`Hello, I would like to ask about ${c.name} (${[whereOf(c), c.university].filter(Boolean).join(", ")}).`);
const applyUrl = c => `apply.html?course=${encodeURIComponent(c.name)}&where=${encodeURIComponent(c.place)}`;

/* up to three courses wait in a bar at the bottom to be compared */
const chosen = [];
const compare = {
  bar: null, window: null,
  flip(c) {
    const i = chosen.indexOf(c);
    if (i >= 0) chosen.splice(i, 1); else { if (chosen.length === 3) chosen.shift(); chosen.push(c); }
    this.show();
  },
  show() {
    if (!this.bar) { document.body.insertAdjacentHTML("beforeend", '<div class="tray" role="region" aria-label="Courses to compare" hidden></div>'); this.bar = $(".tray"); }
    this.bar.hidden = !chosen.length;
    this.bar.innerHTML = `<span role="status">${chosen.length === 1 ? "1 course chosen. Add one more to compare." : `${chosen.length} courses chosen`}</span>${chosen.length > 1 ? '<button class="btn go">Compare</button>' : ""}<button class="btn line">Clear</button>`;
    $(".line", this.bar).onclick = () => { chosen.length = 0; this.show(); };
    if ($(".go", this.bar)) $(".go", this.bar).onclick = () => this.open(chosen);
    document.documentElement.classList.toggle("choosing", !!chosen.length);
    $$(".course").forEach(x => { const on = chosen.includes(x.course), b = $(".vs-add", x); x.classList.toggle("chosen", on); if (b) { b.setAttribute("aria-pressed", on); b.textContent = on ? "Added" : "Compare"; } });
  },
  /* one course: its details. Two or three: side by side */
  open(list) {
    let w = this.window;
    if (!w) { document.body.insertAdjacentHTML("beforeend", '<dialog class="window"><button class="shut" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div class="vs"></div></dialog>'); w = this.window = $(".window"); $(".shut", w).onclick = () => w.close(); w.onclick = e => { if (e.target === w) w.close(); }; }
    const say = v => v || "Ask a counsellor";
    w.setAttribute("aria-label", list.length > 1 ? "Compare courses" : list[0].name);
    $(".vs", w).style.setProperty("--n", list.length);
    $(".vs", w).innerHTML = list.map((c, i) => `<section style="--i:${i}"><h3>${c.name}</h3>
      <p><small>Level</small>${levelOf(c)}</p><p><small>Length</small>${say(c.time)}</p><p><small>Where</small>${whereOf(c)}</p><p><small>University or institute</small>${c.university || (c.place === "Online" ? "TPK Physical Academy" : say())}</p><p><small>About</small>${c.about || "A counsellor can tell you what is taught and how to get in."}</p>
      <div><a class="btn" href="${applyUrl(c)}">Apply</a><a class="btn line" target="_blank" rel="noopener" href="${askUrl(c)}">Ask on WhatsApp</a></div></section>`).join("");
    w.showModal();
  }
};
const cards = new Map();
const cardOf = (c, onSave) => {
  let x = cards.get(c);
  if (x) return x;
  x = document.createElement("article");
  x.className = "course"; x.course = c; x.dataset.l = LEVELS.indexOf(levelOf(c));
  x.innerHTML = `<button class="name"><h3>${c.name}</h3></button><p class="by">${c.university ? `${c.university}, ${whereOf(c)}` : whereOf(c)}<br>${levelOf(c)}${c.time ? `, ${c.time}` : ""}</p>
    <dl><div><dt>Level</dt><dd>${levelOf(c)}</dd></div><div><dt>Length</dt><dd>${c.time || "Ask us"}</dd></div><div><dt>Where</dt><dd>${whereOf(c)}</dd></div></dl>
    <div class="do"><button class="vs-add" aria-pressed="false">Compare</button><button class="heart" aria-label="Save ${c.name}" aria-pressed="${saved.has(c)}">${HEART}</button></div>`;
  $(".name", x).onclick = () => compare.open([c]);
  $(".vs-add", x).onclick = () => compare.flip(c);
  $(".heart", x).onclick = () => { saved.flip(c); $(".heart", x).setAttribute("aria-pressed", saved.has(c)); onSave?.(); };
  cards.set(c, x);
  return x;
};
/* put a list of cards in a box. Cards that stay slide to their new place, new ones rise into it */
const deal = (box, list, onSave) => {
  const was = new Map([...box.children].map(x => [x, x.getBoundingClientRect()])), first = !was.size;
  box.replaceChildren(...list.map(c => cardOf(c, onSave)));
  if (first || calm) return;
  let k = 0;
  for (const x of box.children) {
    const to = x.getBoundingClientRect(), from = was.get(x);
    if (to.top > innerHeight + 200) break;
    if (to.bottom < -200) continue;
    if (from) { const dx = from.left - to.left, dy = from.top - to.top; if (dx || dy) x.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.22,.8,.2,1)" }); }
    else x.animate([{ transform: "translateY(4rem) scale(.94)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 480, delay: Math.min(k++, 11) * 35, easing: "cubic-bezier(.22,.8,.2,1)", fill: "backwards" });
  }
};
/* when nothing matches: say why, and lead to someone who can help */
const nothing = (box, f, clear) => {
  const land = LANDS.find(l => spot(l) === f.country), none = land && !COURSES.some(c => c.place === f.country);
  box.innerHTML = `<h3>${none ? `No courses in ${land.name} are listed yet` : "No course on this site matches that"}</h3><p>${none ? "They will be listed here once the academy confirms them. Until then, ask us what is open to you." : "Try another level or country, or ask us. A counsellor may know of one."}</p><div><button class="btn chat-now">Chat with Agent</button>${none ? `<a class="btn line" href="${landUrl(land)}">About ${land.name}</a>` : ""}<button class="btn line clear">Start again</button></div>`;
  $(".chat-now", box).onclick = () => $(".wa").click();
  $(".clear", box).onclick = clear;
};

/* The boarding pass on the home page: from Sri Lanka to one country after another, with a subject. Both flip over like the
   board at an airport, and the headline follows the subject. Pressing the pass opens the finder with that choice */
if ($("#pass")) {
  const box = $("#pass"), role = $("#role"), be = $("#be"), head = $(".become"), flaps = $$(".flap", box), hold = $(".hold", box), link = $(".whole", box), plane = $(".plane", box);
  const TINT = ["#cfddff", "#bdeeda", "#ffd3bf", "#ffe48a"], order = [3, 0, 5, 1, 2, 8, 4, 6, 7, 9];
  /* the order of the countries takes turns between those with courses here and the others */
  const ready = LANDS.filter(l => COURSES.some(c => c.place === spot(l))), rest = LANDS.filter(l => !ready.includes(l)), lands = rest.flatMap((l, i) => i % 3 ? [l] : [ready[i / 3 % ready.length], l]);
  const an = w => /^[aeiou]/.test(w) ? "Become an" : "Become a";
  let now = -1, play = !calm, spent = 0;
  const flip = (el, html) => {
    const old = el.dataset.now || ""; el.dataset.now = html;
    if (calm || !old || old === html) { el.innerHTML = `<span>${html}</span>`; return; }
    el.innerHTML = `<span>${html}</span><span class="low" aria-hidden="true">${old}</span><span class="top" aria-hidden="true">${old}</span><span class="new" aria-hidden="true">${html}</span>`;
    const o = { duration: 300, easing: "cubic-bezier(.5,0,.8,.6)", fill: "both" };
    $(".top", el).animate([{ transform: "rotateX(0deg)" }, { transform: "rotateX(-90deg)" }], o);
    $(".new", el).animate([{ transform: "rotateX(90deg)" }, { transform: "rotateX(0deg)" }], { duration: 420, delay: 300, easing: "cubic-bezier(.2,1.3,.4,1)", fill: "both" }).finished.then(() => { if (el.dataset.now === html) el.innerHTML = `<span>${html}</span>`; }, () => {});
  };
  const show = i => {
    now = i; spent = 0;
    const k = order[i % order.length], a = AREAS[k], l = lands[i % lands.length], n = COURSES.filter(c => fits(c, { subject: k, country: spot(l), level: "" })).length;
    be.textContent = an(a.job); role.innerHTML = [...a.job].map((c, x) => `<span class="lt" style="--n:${x}">${c}</span>`).join("");
    flip(flaps[0], `${flag(l.name)}${spot(l)}`); setTimeout(() => flip(flaps[1], a.name), calm ? 0 : 140); setTimeout(() => flip(flaps[2], n ? `${n} ${n === 1 ? "course" : "courses"}` : "Ask us"), calm ? 0 : 280);
    link.href = `courses.html?subject=${k}&country=${encodeURIComponent(spot(l))}&level=`;
    link.setAttribute("aria-label", `${a.name} in ${l.name}: open the course finder`);
    document.documentElement.style.setProperty("--tint", TINT[i % 4]);
    if (!calm) plane.animate([{ transform: "translateX(-40%)", opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .88 }, { transform: "translateX(40%)", opacity: 0 }], { duration: 3600, easing: "cubic-bezier(.45,0,.4,1)" });
  };
  /* the headline is as large as the longest word allows, so it keeps one size while the words change */
  const rule = document.createElement("span"); rule.className = "rule";
  const measure = () => {
    const two = getComputedStyle(head).flexDirection === "column";
    head.append(rule);
    const widest = Math.max(...AREAS.map(a => { rule.textContent = two ? (a.job.length > 9 ? a.job : "Become an") : `${an(a.job)} ${a.job}`; return rule.offsetWidth; }));
    rule.remove();
    for (const x of $$(".fit", head)) x.style.fontSize = `${Math.min(1, head.clientWidth * .985 / widest).toFixed(3)}em`;
  };
  const label = () => { hold.classList.toggle("off", !play); hold.setAttribute("aria-label", play ? "Pause the boarding pass" : "Play the boarding pass"); };
  hold.onclick = () => { play = !play; label(); };
  measure(); show(0); label();
  document.fonts.ready.then(measure); document.fonts.addEventListener?.("loadingdone", measure); addEventListener("resize", measure);
  /* it waits while the pointer rests on it, so that what is read is what opens */
  setInterval(() => { const r = box.getBoundingClientRect(); if (play && !document.hidden && r.bottom > 80 && r.top < innerHeight && !box.matches(":hover, :has(:focus-visible)") && (spent += 250) >= 4200) show(now + 1); }, 250);
}

/* The finder on the home page: the answer is a few cards and a button to the full list */
if ($("#find-home")) {
  const box = $("#find-home"), f = blank(), out = $(".hits", box), none = $(".none", box), all = $(".all", box);
  const draw = () => {
    const hits = COURSES.filter(c => fits(c, f)), any = f.subject !== "" || f.country || f.level;
    none.hidden = !!hits.length; out.hidden = !any || !hits.length;
    if (hits.length) deal(out, any ? hits.slice(0, 3) : []); else nothing(none, f, () => { Object.assign(f, blank()); redo(); draw(); });
    all.hidden = !hits.length;
    all.textContent = any ? `See ${hits.length === 1 ? "this course" : `all ${hits.length} courses`}` : `See all ${COURSES.length} courses`;
    all.href = `courses.html${any ? `?subject=${f.subject}&country=${encodeURIComponent(f.country)}&level=${encodeURIComponent(f.level)}` : ""}`;
  };
  const redo = seeker($(".seeker", box), f, draw);
  draw();
}

/* The course list. <div class="course-list" data-place="India"> shows one country, without data-place it shows everything with the finder */
$$(".course-list").forEach(box => {
  const place = box.dataset.place, all = COURSES.filter(c => !place || c.place === place), STEP = 12;
  const wrap = box.closest(".has-courses");
  if (wrap) wrap.hidden = !all.length;
  if (!all.length) return;
  $$(".no-courses").forEach(x => { x.hidden = true; });
  const unis = [...new Set(all.map(c => c.university).filter(Boolean))];
  box.innerHTML = `${place ? "" : '<div class="seeker"></div>'}
    <div class="tools"><label class="sr" for="q">Search by name</label><input class="search" id="q" type="search" placeholder="Or search by name" autocomplete="off">
    ${place ? "" : `<button class="only" aria-pressed="false">${HEART}Saved</button>`}</div>
    ${place && unis.length > 1 ? `<label class="uni">University <select><option value="">All universities</option>${unis.map(x => `<option>${x}</option>`).join("")}</select></label>` : ""}
    <p id="count" role="status"></p><div class="hits"></div><div class="none" hidden></div><button class="btn line all">Show all</button><a class="btn send" target="_blank" rel="noopener" hidden>Ask about these on WhatsApp</a>`;
  const q = $(".search", box), hitsBox = $(".hits", box), none = $(".none", box), only = $(".only", box), every = $(".all", box), send = $(".send", box), uni = $(".uni select", box);
  const f = blank();
  let full = false, mine = !place && query.has("saved"), redo = () => {};
  const clear = () => { Object.assign(f, blank()); q.value = ""; mine = false; redo(); draw(); };
  const draw = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), exact = q.value.trim().toLowerCase();
    const hits = all.filter(c => (!mine || saved.has(c)) && fits(c, f) && (!uni || !uni.value || c.university === uni.value)
      && words.every(w => `${c.name} ${/\bIT\b|Comput|CSE|Information/.test(c.name) ? "IT computing information technology" : ""} ${c.place} ${c.university || ""} ${c.level || ""} ${c.about || ""}`.toLowerCase().includes(w)));
    /* names that match come before courses that only mention the word */
    if (words.length) { const rank = c => { const n = c.name.toLowerCase(); return n === exact ? 0 : words.every(w => n.includes(w)) ? 1 : 2; }; hits.sort((a, b) => rank(a) - rank(b)); }
    const list = full || mine ? hits : hits.slice(0, STEP);
    if (only) only.setAttribute("aria-pressed", mine);
    $("#count").textContent = hits.length ? `${hits.length} ${hits.length === 1 ? "course" : "courses"}` : mine ? "Nothing saved yet. Tap the heart on a course to keep it here." : "";
    deal(hitsBox, list, () => { if (mine) draw(); });
    none.hidden = !!hits.length || mine;
    if (!none.hidden) nothing(none, f, clear);
    every.hidden = list.length === hits.length;
    every.textContent = `Show all ${hits.length} courses`;
    send.hidden = !mine || !hits.length;
    send.href = waLink("Hello, I would like to ask about these courses:\n" + hits.map(c => `- ${c.name} (${[whereOf(c), c.university].filter(Boolean).join(", ")})`).join("\n"));
  };
  if (!place) {
    const s = query.get("subject");
    if (s && AREAS[s]) f.subject = +s;
    f.country = query.get("country") || ""; f.level = LEVELS.includes(query.get("level")) ? query.get("level") : "";
    redo = seeker($(".seeker", box), f, () => { full = mine = false; draw(); });
    addEventListener("tpk-area", e => { Object.assign(f, blank(), { subject: e.detail }); q.value = ""; full = mine = false; redo(); draw(); $("#all").scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }); });
  }
  q.oninput = () => { mine = false; draw(); };
  if (only) only.onclick = () => { mine = !mine; q.value = ""; Object.assign(f, blank()); redo(); draw(); };
  every.onclick = () => { full = true; draw(); $$(".name", hitsBox)[STEP].focus({ preventScroll: true }); };
  if (uni) uni.onchange = () => { full = false; draw(); };
  const wanted = !place && query.get("find");
  if (wanted) q.value = wanted;
  draw();
  if (wanted || mine || !place && ["subject", "country", "level"].some(k => query.get(k))) $("#all").scrollIntoView({ block: "start", behavior: "instant" });
  const exact = wanted && all.find(c => c.name === wanted);
  if (exact && !document.documentElement.classList.contains("look")) setTimeout(() => compare.open([exact]), 700);
});

$$("#main .chat-now").forEach(b => { b.onclick = () => $(".wa").click(); });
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
  LANDS.filter(c => !c.page).forEach(c => f.place.add(new Option(c.name, c.name)));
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
  $$(".course").slice(0, 9).forEach(x => x.classList.add("flip"));
  const flips = $$(".flip, .faces img, .faq details, #steps li");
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
  const turns = $$(".turn"), flight = $("#stairs");
  let px = 0, py = 0, sx = 0, sy = 0, moved = false;
  if (hover) addEventListener("pointermove", e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; if (!moved && turns.some(t => t.on)) { moved = true; requestAnimationFrame(live); } }, { passive: true });
  /* runs only while something still has to move */
  const live = () => {
    sx += (px - sx) * .09; sy += (py - sy) * .09;
    turns.forEach(t => { if (t.on) t.style.transform = `rotateY(${(sx * 40).toFixed(1)}deg) rotateX(${(-sy * 24).toFixed(1)}deg)`; });
    moved = Math.abs(px - sx) + Math.abs(py - sy) > .002;
    if (moved) requestAnimationFrame(live);
  };
  /* a logo out of sight rests. The one in the footer swings into place when it is reached */
  const eye = new IntersectionObserver(all => all.forEach(e => { $(".turn", e.target).on = e.isIntersecting; e.target.classList.toggle("off", !e.isIntersecting); }));
  $$(".logo").forEach(logo => {
    const mark = $(".p-mark", logo);
    let spinning = false;
    const spin = () => { if (spinning) return; spinning = true; mark.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(360deg)" }], { duration: 1300, easing: "cubic-bezier(.5,0,.15,1)" }).finished.finally(() => { spinning = false; }); };
    if (logo.closest("footer")) logo.classList.add("off");
    logo.addEventListener("pointerenter", spin);
    logo.addEventListener("focus", spin);
    eye.observe(logo);
  });
  if (hover) {
    const pull = (el, f) => {
      let box, wait = 0;
      el.addEventListener("pointerenter", () => { box = el.getBoundingClientRect(); });
      el.addEventListener("pointermove", e => { if (wait || !box) return; wait = requestAnimationFrame(() => { wait = 0; if (box) f((e.clientX - box.left) / box.width - .5, (e.clientY - box.top) / box.height - .5); }); });
      el.addEventListener("pointerleave", () => { box = null; f(0, 0); });
    };
    $$(".mark:not(.first), .tile:not(.chat), .person img, .faces img").forEach(el => { el.classList.add("tilt"); pull(el, (x, y) => { el.style.transform = x || y ? `perspective(50rem) rotateY(${(x * 16).toFixed(1)}deg) rotateX(${(-y * 14).toFixed(1)}deg) translateZ(1.4rem)` : ""; }); });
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

/* This page is being shown inside a bubble of another page (`look` is set in the head). It only scrolls: a press opens it */
if (document.documentElement.classList.contains("look")) {
  const say = m => parent.postMessage(m, "*"), el = document.scrollingElement;
  addEventListener("click", e => {
    e.preventDefault(); e.stopImmediatePropagation();
    say({ tpk: "press", y: scrollY, href: e.target.closest?.("a[href]")?.getAttribute("href") || "", x: e.clientX / innerWidth, up: e.clientY / innerHeight });
  }, true);
  /* at the top and the bottom the wheel must not go on to the page behind */
  addEventListener("wheel", e => { if (e.deltaY < 0 ? scrollY <= 0 : scrollY + innerHeight >= el.scrollHeight - 1) e.preventDefault(); }, { passive: false });
  addEventListener("scroll", () => say({ tpk: "at", y: scrollY }), { passive: true });
  addEventListener("message", e => {
    if (e.source !== parent || !e.data) return;
    if (e.data.tpk === "top") scrollTo({ top: 0, behavior: "instant" });
    if (e.data.tpk === "dark") document.documentElement.classList.toggle("dark", !!e.data.on);
    if (e.data.tpk === "by") scrollBy({ top: +e.data.y || 0, behavior: "instant" });
  });
  addEventListener("load", () => Promise.race([document.fonts.ready, new Promise(ok => setTimeout(ok, 600))]).then(() => say({ tpk: "ready" })));
}
