const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const calm = document.documentElement.classList.contains("calm");
const page = document.body.dataset.page;
/* a headline cut into letters, so that they can come in one after another. Words never break in the middle */
const letters = text => { let n = 0; return text.split(" ").map(w => `<span class="lt" aria-hidden="true">${[...w].map(c => `<span style="--n:${n++}">${c}</span>`).join("")}</span>`).join(" "); };
const query = new URLSearchParams(location.search);

/* Every photo has lighter copies (name-500.webp and so on). The browser picks the one that fits the screen.
   A photo that is not in this list is simply loaded as it is, so give a new photo a new file name. */
const COPIES = {"crest":[[240,240],[480,480],[900,900]],"abeysinghe":[[300,300],[700,522]],"chandrarajan":[[300,300],[700,700]],"canada":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"kalaielan":[[300,300],[700,700]],"logo":[[360,360],[700,700]],"india":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"business":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"mathuja":[[300,300],[700,700]],"childhood":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"it":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"dubai":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"sankalpana":[[300,300],[700,700]],"wijesinghe":[[300,300],[700,700]],"student":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]],"nurse":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2600,2600]],"malaysia":[[500,500],[800,800],[1200,1200],[1600,1600],[2200,2200],[2800,2800]]};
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

/* The menu, shared by every page: small icons that float over the page, each in its own arch.
   Pressing one makes it grow into a big view of that page. Pressing the big view opens the page.
   Computers have the icons down the left side, phones and tablets along the bottom, always on a gentle curve. */
const slug = p => p.page.replace(".html", "");
const ICONS = {
  Home: "M3 11 12 4l9 7M5.5 9.5V20h13V9.5M10 20v-6h4v6",
  Courses: "M12 6.5C10 5 7 4.500 3 4.500V18c4 0 7 .5 9 2 2-1.500 5-2 9-2V4.500c-4 0-7 .5-9 2ZM12 6.500V20",
  "Study Abroad": "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18",
  About: "M3 9.500 12 4l9 5.500ZM5.500 9.500V17M10 9.500V17M14 9.500V17M18.500 9.500V17M3 20h18M4.500 17h15",
  Staff: "M9 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2.500 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6M16 5a3.300 3.300 0 0 1 0 6.300M18 14.500c2.300.8 3.500 2.700 3.500 5.500",
  Contact: "M3 5h18v13H3ZM3 6l9 7 9-7",
  Apply: "M13 20H5V4h14v6M8.500 8.500h7M8.500 12.500h4M20.500 13.500l-6 6-2.500.5.5-2.500 6-6Z",
  phone: "M5 3.500h4l1.700 4.500-2.300 1.700a12 12 0 0 0 5.900 5.900L16 13.300l4.500 1.700v4c0 1-.7 1.500-1.500 1.500C10.500 20.500 3.500 13.500 3.500 5c0-.8.5-1.500 1.500-1.500Z",
  shut: "M5 5l14 14M19 5 5 19"
};
const icon = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name] || ICONS.Home}"/></svg>`;
/* the icons, in order: the countries share one, which opens as four pictures */
const inside = PAGES.filter(p => p.inside);
const ITEMS = PAGES.filter(p => p === inside[0] || !p.inside).map(p => p.inside ? { name: "Study Abroad", note: "Choose a country", all: inside } : p);
const here = p => p.all ? p.all.some(x => x.page === page) : p.page === page;
/* the logo is a solid object: each part is a stack of thin slices, dark at the sides and in its own colour at the front */
const solid = (part, slices) => `<span class="part p-${part}">${Array.from({ length: slices }, (_, i) => `<img src="assets/img/logo-${part}-${i && i < slices - 1 ? "side" : "front"}.webp" alt="" style="--z:${i - (slices - 1) / 2}">`).join("")}</span>`;
$("#header").innerHTML = `<a class="logo" href="index.html" aria-label="The Pacific Kalvin Academy, home"><span class="turn"><span class="sway">${solid("mark", 13)}${solid("name", 4)}${solid("line", 4)}</span></span></a>
  <div class="side"><a class="kept" href="courses.html?saved=1" hidden></a><a class="call" href="${SITE.phoneLink}">${icon("phone")}<span>${SITE.phone}</span></a></div>
  <nav class="dock" aria-label="Main">${ITEMS.map((p, i) => {
    const kind = `class="dot${here(p) ? " here" : ""}${p.name === "Apply" ? " apply" : ""}" style="--i:${i};--a:${Math.sin(Math.PI * (i + .5) / ITEMS.length).toFixed(3)}"${here(p) ? ' aria-current="page"' : ""}`, face = `<i>${icon(p.name)}</i><span>${p.name}</span>`;
    return p.all ? `<button ${kind}>${face}</button>` : `<a ${kind} href="${p.page}">${face}</a>`;
  }).join("")}</nav>`;
saved.show();
{
  document.body.insertAdjacentHTML("beforeend", `<div class="veil"></div><div class="big" role="dialog" aria-label="">
    ${PAGES.map(p => `<a class="layer" href="${p.page}"><img alt=""></a>`).join("")}
    <div class="layer worlds">${inside.map(p => `<a href="${p.page}">${photo(COUNTRIES.find(c => c.page === p.page).image, "(max-width:700px) 80vw, (max-width:1099px) 60vh, 72vh", 'loading="lazy"')}<b>${p.name}</b></a>`).join("")}</div>
    <div class="about"><b></b><span></span><i></i></div><button class="shut" aria-label="Close">${icon("shut")}</button><div class="cover"></div></div>`);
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
    const s = Math.max(r.width / c.width, r.height / c.height), x = (c.width - r.width / s) / 2, y = (c.height - r.height / s) / 2, top = r.width / 2 / s;
    return { transform: `translate(${r.left + r.width / 2 - c.left - c.width / 2}px,${r.top + r.height / 2 - c.top - c.height / 2}px) scale(${s})`, clipPath: `inset(${y}px ${x}px ${y}px ${x}px round ${top}px ${top}px ${top * .3}px ${top * .3}px)`, s };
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
      : { transform: `translate(${a.left + a.width / 2 - innerWidth / 2}px,${a.top + innerHeight * size / 2 - innerHeight / 2}px) scale(${size})`, clipPath: `inset(0px 0px ${Math.max(0, innerHeight - a.height / size)}px 0px round 1.4rem)` };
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

  /* the icons swell as the pointer comes near */
  let frame = 0;
  addEventListener("pointermove", e => {
    if (calm || !side.matches || e.pointerType === "touch" || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const near = e.clientX < innerWidth * .14;
      dots.forEach(d => {
        const h = d.offsetHeight, y = d.parentElement.getBoundingClientRect().top + d.offsetTop + h / 2, far = Math.abs(e.clientY - y) / (h * 2.2);
        d.style.setProperty("--s", near && far < 1 ? (1 + .3 * Math.cos(far * Math.PI / 2) ** 2).toFixed(3) : 1);
      });
    });
  }, { passive: true });
  root.addEventListener("pointerleave", () => dots.forEach(d => d.style.setProperty("--s", 1)));

  /* once the page has settled, load the pictures one by one, so that a big view opens without waiting.
     Phones load each picture when its icon is pressed, to save data */
  const fetchAll = async () => { for (const x of layers) { if (innerWidth <= 700 || x === worlds) return; fill(x); await $("img", x).decode().catch(() => {}); } };
  addEventListener("load", () => setTimeout(fetchAll, 900));
  /* coming back with the browser's back button */
  addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
}
$("#footer").innerHTML = `<img ${pic("assets/img/crest.png", "8rem")} alt="">
  <nav aria-label="Footer">${PAGES.filter(p => p.name !== "Home" && !p.inside).map(p => `<a href="${p.page}">${p.name}</a>`).join("")}</nav>
  <div class="talk"><a href="${SITE.phoneLink}">${SITE.phone}</a><br>${SITE.hours.replace(/ (am|pm)/g, "&nbsp;$1")}</div>
  <p>The Pacific Kalvin Academy is part of GK Vector Prime Enterprises Pvt Ltd.</p>`;
if (!["contact.html", "apply.html"].includes(page)) {
  document.body.insertAdjacentHTML("beforeend", `<a class="btn wa away" href="${waLink("Hello, I would like to ask about a course.")}" target="_blank" rel="noopener">Chat on WhatsApp</a>`);
  /* it waits until the opening has been read, and steps aside for the footer */
  const wa = $(".wa"), place = () => wa.classList.toggle("away", scrollY < innerHeight * .6 || $("#footer").getBoundingClientRect().top < innerHeight);
  addEventListener("scroll", place, { passive: true });
  place();
}

/* Home */
const find = name => `courses.html?find=${encodeURIComponent(name)}`;
if ($("#courses")) {
  /* pointing at a name shows its photo in the arch */
  const shot = (c, sizes) => `<img src="assets/img/${c.photo}-900.webp" srcset="${[500, 900, 1500, 2200].map(w => `assets/img/${c.photo}-${w}.webp ${w}w`).join(", ")}" sizes="${sizes}" alt="" loading="lazy" decoding="async">`;
  $("#pick-photo").innerHTML = SHOWN.map(c => shot(c, "(max-width:960px) 1px, (min-width:3200px) 2050px, (min-width:2200px) 1440px, min(76vw, 1110px)")).join("");
  $("#courses").innerHTML = SHOWN.map(c => `<a href="${find(c.name)}">${shot(c, "9rem")}<span>${c.name}</span></a>`).join("");
  const pics = $$("#pick-photo img"), names = $$("#courses a"), on = i => pics.forEach((x, k) => x.classList.toggle("on", k === i));
  names.forEach((x, i) => { x.onpointerenter = x.onfocus = () => on(i); });
  on(0);
}
if ($("#lands")) $("#lands").innerHTML = COUNTRIES.map(c => `<a class="land" href="${c.page}">${photo(c.image, "(max-width:600px) 70vw, (max-width:960px) 69vw, (min-width:3200px) 2050px, (min-width:2200px) 1440px, min(79vw, 1095px)")}<h3>${c.name}</h3></a>`).join("");
$$(".total").forEach(x => { x.textContent = COURSES.length; });
if ($("#screen")) {
  /* four arches: one at a time opens wide, and the headline follows it */
  const box = $("#screen"), role = $("#role"), hold = $(".hold");
  box.innerHTML = SLIDES.map((c, i) => `<button class="bay" aria-label="Show ${c.job}"><i>${photo(c.image, "(max-width:560px) 110vw, (max-width:960px) 100vw, (min-width:3200px) 1800px, (min-width:2200px) 1260px, max(50vw, 900px)", `style="object-position:${c.focus}" ${i ? 'fetchpriority="low"' : 'fetchpriority="high"'}`)}</i></button>`).join("");
  const bays = $$(".bay", box);
  let now = 0, play = !calm, spent = 0;
  const show = i => {
    now = i % bays.length; spent = 0;
    bays.forEach((x, k) => { x.classList.toggle("on", k === now); x.setAttribute("aria-pressed", k === now); });
    role.innerHTML = `<b>${calm ? SLIDES[now].job : letters(SLIDES[now].job)}</b>`;
  };
  const label = () => { hold.classList.toggle("off", !play); hold.setAttribute("aria-label", play ? "Pause slideshow" : "Play slideshow"); };
  bays.forEach((x, i) => { x.onclick = () => show(i); });
  hold.onclick = () => { play = !play; label(); };
  show(0); label();
  setInterval(() => { if (play && !document.hidden && scrollY < innerHeight && (spent += 250) >= 4500) show(now + 1); }, 250);
}

/* Courses page: a slideshow of the subjects that plays by itself. Pressing a name shows its picture */
if ($("#subjects")) {
  const box = $("#subject-photos"), list = $("#subjects");
  box.innerHTML = SUBJECTS.map(s => photo(s.image, "(max-width:960px) 100vw, 66vw", `loading="lazy" style="object-position:${s.focus}"`)).join("");
  list.innerHTML = SUBJECTS.map(s => `<li><button>${s.name}</button></li>`).join("");
  const pics = $$("img", box), names = $$("button", list);
  let now = 0, spent = 0;
  const show = i => {
    now = i % pics.length; spent = 0;
    pics.forEach((x, k) => x.classList.toggle("on", k === now));
    names.forEach((x, k) => x.setAttribute("aria-pressed", k === now));
  };
  names.forEach((x, i) => x.onclick = () => show(i));
  show(0);
  if (!document.documentElement.classList.contains("calm")) setInterval(() => {
    const r = box.getBoundingClientRect();
    if (!document.hidden && r.bottom > 0 && r.top < innerHeight && !$(":focus-visible", list) && (spent += 250) >= 4000) show(now + 1);
  }, 250);
}

/* The course list. <div class="course-list" data-place="India"> shows one country, without data-place it shows everything */
$$(".course-list").forEach(box => {
  const place = box.dataset.place, all = COURSES.filter(c => !place || c.place === place), STEP = 12;
  const wrap = box.closest(".has-courses");
  if (wrap) wrap.hidden = !all.length;
  if (!all.length) return;
  $$(".no-courses").forEach(x => { x.hidden = true; });
  const uniq = k => [...new Set(all.map(c => c[k]).filter(Boolean))], cats = uniq("category"), unis = uniq("university");
  box.innerHTML = `<div class="tools"><label class="sr" for="q">Search courses</label><input class="search" id="q" type="search" placeholder="Try nursing" autocomplete="off">
    ${place ? "" : `<button class="only" aria-pressed="false">${HEART}Saved</button>`}</div>
    ${cats.length > 1 ? `<div class="cats" role="group" aria-label="Category">${["All", ...cats].map((x, i) => `<button aria-pressed="${!i}">${x}</button>`).join("")}</div>` : ""}
    ${unis.length > 1 ? `<label class="uni">University <select><option value="">All universities</option>${unis.map(x => `<option>${x}</option>`).join("")}</select></label>` : ""}
    <p id="count" role="status"></p><div class="rows"></div><button class="btn line all">Show all</button><a class="btn send" target="_blank" rel="noopener" hidden>Ask about these on WhatsApp</a>`;
  const q = $(".search", box), rows = $(".rows", box), only = $(".only", box), every = $(".all", box), send = $(".send", box), uni = $(".uni select", box);
  let cat = "", full = false, mine = !place && query.has("saved");
  const where = c => [c.place === "Online" ? "Online" : place ? "" : c.place, c.university].filter(Boolean).join(", ");
  const draw = open => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), exact = q.value.trim().toLowerCase();
    const hits = all.filter(c => (!mine || saved.has(c)) && (!cat || c.category === cat) && (!uni || !uni.value || c.university === uni.value)
      && words.every(w => `${c.name} ${c.place} ${c.university || ""} ${c.category || ""} ${c.about || ""}`.toLowerCase().includes(w)));
    /* names that match come before courses that only mention the word */
    if (words.length) { const rank = c => { const n = c.name.toLowerCase(); return n === exact ? 0 : words.every(w => n.includes(w)) ? 1 : 2; }; hits.sort((a, b) => rank(a) - rank(b)); }
    const list = full || mine || words.length ? hits : hits.slice(0, STEP);
    if (only) only.setAttribute("aria-pressed", mine);
    $("#count").textContent = hits.length ? `${hits.length} ${hits.length === 1 ? "course" : "courses"}` : mine ? "Nothing saved yet. Tap the heart beside a course to keep it here." : "No course matches that search. Try a shorter word, or ask us on WhatsApp.";
    rows.replaceChildren(...list.map((c, i) => {
      const r = document.createElement("div");
      r.className = "row";
      r.innerHTML = `<button class="name" aria-expanded="false"><b>${c.name}</b><span>${where(c)}</span><span>${c.time || ""}</span></button><button class="heart" aria-label="Save ${c.name}" aria-pressed="${saved.has(c)}">${HEART}</button>
        <div class="more"><div>${c.about ? `<p>${c.about}</p>` : ""}<a class="link" href="apply.html?course=${encodeURIComponent(c.name)}&where=${encodeURIComponent(c.place)}">Apply for this course</a><a class="link" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about ${c.name} (${[c.place, c.university].filter(Boolean).join(", ")}).`)}">Ask on WhatsApp</a></div></div>`;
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
  $$(".cats button", box).forEach((b, i) => b.onclick = () => { cat = i ? cats[i - 1] : ""; $$(".cats button", box).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  if (uni) uni.onchange = () => draw();
  const wanted = !place && query.get("find");
  if (wanted) q.value = wanted;
  draw(wanted);
  if (wanted || mine) box.scrollIntoView({ block: "start", behavior: "instant" });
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

/* Motion. The page is built like the academy's building: steps slide in, columns rise, arches grow out of them,
   and each large section opens like an arched doorway as it is scrolled into view.
   Everything is visible without this part; it only hides what it is about to show. */
if (!calm) {
  const root = document.documentElement;
  /* headlines: large ones by the letter, others by the word */
  const split = (el, byLetter) => {
    const text = el.textContent.trim();
    if (!text) return;
    el.setAttribute("aria-label", text);
    el.innerHTML = byLetter ? letters(text) : text.split(/\s+/).map((w, i) => `<span class="wd" aria-hidden="true"><span style="--n:${i}">${w}</span></span>`).join(" ");
  };
  $$("#main h1").forEach(h => { const s = $("[aria-hidden]", h); if (s) s.firstChild.replaceWith(Object.assign(document.createElement("span"), { innerHTML: `${letters("Become a")} ` })); else split(h, true); });
  const heads = $$("#main h2:not(.sr):not([tabindex])").filter(h => h.textContent.trim());
  heads.forEach(h => split(h, false));
  $$(".hall path").forEach((x, i) => x.style.setProperty("--n", i));

  /* small things wait until they are seen, then play once, one after another */
  const kinds = [[".names a, .row, .faq > *, #steps li, .lessons li", "wipe"], [".person img, .faces img, .logos a, .pick > .arch", "grow"]];
  let waiting = heads.map(el => ({ el, kind: "say-it" }));
  kinds.forEach(([sel, kind]) => $$(sel, $("#main")).forEach(el => waiting.push({ el, kind })));
  waiting.forEach(w => w.el.classList.add("wait"));

  /* doorways: `q` goes from 1, a closed arch, to 0, fully open. Once open a doorway stays open */
  let doors = $$(".band, .start, .join, .cinema, .land, .views img").map(el => ({ el, q: 1 }));
  doors.forEach((d, i) => { d.el.classList.add("door"); d.el.style.setProperty("--q", 1); d.late = d.el.matches(".land") && innerWidth > 960 ? [...d.el.parentElement.children].indexOf(d.el) * .13 : 0; });
  const opened = d => { d.el.classList.remove("door"); d.el.style.removeProperty("--q"); doors = doors.filter(x => x !== d); };

  /* sentences light up word by word while they are scrolled through */
  let lit = $$("#main .band p, #main .start p, #main .join p, #main .why p, #main .sec .lead, #main .two p").filter(p => !p.children.length && !p.closest("form, [hidden], .faq, .app-page") && p.textContent.trim().split(/\s+/).length > 5).map(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span style="--n:${i}">${w}</span>`).join(" ");
    el.classList.add("lit");
    return { el, n: words.length, r: 0 };
  });

  /* the opening sinks into its steps as the page scrolls away, and a red column measures how far you have come */
  const sink = $(".hero") || $(".top");
  document.body.insertAdjacentHTML("beforeend", '<div class="far" aria-hidden="true"></div>');
  const far = $(".far");
  const ride = () => { far.style.transform = `scaleY(${(scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4)})`; if (scrollY < innerHeight * 1.2) sink.style.setProperty("--s", (scrollY / innerHeight).toFixed(3)); };

  let running = false;
  const step = () => {
    const vh = innerHeight, full = root.scrollHeight;
    ride();
    const seen = waiting.map(w => ({ w, r: w.el.getBoundingClientRect() })).filter(({ r }) => r.height && r.top < vh * .92);
    const at = doors.map(d => d.el.getBoundingClientRect());
    let more = false;
    doors.slice().forEach((d, i) => {
      const r = at[i];
      if (!r.height) return;
      const way = Math.min(vh * .55, Math.max(80, full - (r.top + scrollY))), goal = 1 - Math.min(1, Math.max(0, (vh - r.top) / way - d.late) / (1 - d.late));
      if (goal < d.q) { d.q += (goal - d.q) * .16; more = true; }
      if (d.q < .004) opened(d); else d.el.style.setProperty("--q", d.q.toFixed(4));
      if (Math.abs(d.q - goal) < .002) more = more && goal === 0;
    });
    lit = lit.filter(l => {
      const r = l.el.getBoundingClientRect();
      if (!r.height) return true;
      const way = Math.min(vh * .45, Math.max(60, full - (r.top + scrollY) - vh * .06)), goal = Math.min(1, Math.max(0, (vh * .94 - r.top) / way));
      if (goal > l.r) { l.r += (goal - l.r) * .14; more = true; }
      if (l.r > .985) { l.el.classList.remove("lit"); l.el.style.removeProperty("--r"); return false; }
      l.el.style.setProperty("--r", (l.r * (l.n + 5)).toFixed(2));
      return true;
    });
    let n = 0;
    seen.sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left).forEach(({ w, r }) => {
      const above = r.bottom < 0;
      w.el.classList.remove("wait");
      if (above) return;
      w.el.style.setProperty("--k", w.kind === "say-it" ? 0 : Math.min(n++, 12));
      w.el.classList.add(w.kind);
      w.el.addEventListener("animationend", e => { if (w.kind !== "say-it" && e.target === w.el) { w.el.classList.remove(w.kind); w.el.style.removeProperty("--k"); } });
    });
    if (seen.length) { const gone = new Set(seen.map(s => s.w)); waiting = waiting.filter(w => !gone.has(w)); }
    if (more) requestAnimationFrame(step); else running = false;
  };
  const wakeUp = () => { if (!running) { running = true; requestAnimationFrame(step); } };
  addEventListener("scroll", wakeUp, { passive: true });
  addEventListener("resize", wakeUp);
  addEventListener("load", wakeUp);
  /* keyboard users reach things before they scroll to them */
  addEventListener("focusin", e => { doors.filter(d => d.el.contains(e.target)).forEach(opened); waiting.filter(w => w.el.contains(e.target)).forEach(w => w.el.classList.remove("wait")); });
  addEventListener("beforeprint", () => { doors.slice().forEach(opened); waiting.forEach(w => w.el.classList.remove("wait")); lit.forEach(l => l.el.classList.remove("lit")); lit = []; });
  wakeUp();

  /* the logo turns towards the pointer */
  const turn = $(".turn");
  let soon = 0, home;
  if (matchMedia("(hover:hover)").matches) addEventListener("pointermove", e => {
    if (soon || scrollY > 200) return;
    soon = requestAnimationFrame(() => { soon = 0; home ||= $(".logo").getBoundingClientRect(); const r = home; turn.style.transform = `rotateY(${((e.clientX - r.left - r.width / 2) / innerWidth * 34).toFixed(2)}deg) rotateX(${((r.top + r.height / 2 - e.clientY) / innerHeight * 22).toFixed(2)}deg)`; });
  }, { passive: true });
  const mark = $(".p-mark", turn), spin = () => { if (!mark.spinning) { mark.spinning = true; mark.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(360deg)" }], { duration: 1300, easing: "cubic-bezier(.5,0,.15,1)" }).finished.finally(() => { mark.spinning = false; }); } };
  $(".logo").addEventListener("pointerenter", spin);
  $(".logo").addEventListener("focus", spin);

  /* photos tilt in 3D under the pointer, and buttons are drawn towards it */
  if (matchMedia("(hover:hover)").matches) {
    const pull = (el, f) => {
      let box, wait = 0;
      el.addEventListener("pointerenter", () => { box = el.getBoundingClientRect(); });
      el.addEventListener("pointermove", e => { if (wait || !box) return; wait = requestAnimationFrame(() => { wait = 0; if (box) f((e.clientX - box.left) / box.width - .5, (e.clientY - box.top) / box.height - .5); }); });
      el.addEventListener("pointerleave", () => { box = null; f(0, 0); });
    };
    $$(".person, .faces img, .views figure, .logos a").forEach(el => { el.classList.add("tilt"); const t = el.matches(".person") ? $("img", el) : el; pull(el, (x, y) => { t.style.transform = x || y ? `perspective(46rem) rotateY(${(x * 22).toFixed(1)}deg) rotateX(${(-y * 16).toFixed(1)}deg) scale(1.03)` : ""; }); });
    $$("#main .btn").forEach(el => pull(el, (x, y) => { el.style.translate = x || y ? `${(x * 14).toFixed(1)}px ${(y * 10).toFixed(1)}px` : ""; }));
  }

  /* arches spread out behind the closing words, like a sound in a hall */
  $$(".join").forEach(j => j.insertAdjacentHTML("afterbegin", `<svg class="halls" viewBox="-500 -420 1000 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[0, 1, 2, 3].map(i => `<path style="--i:${i}" d="M-100 0V-110A100 100 0 0 1 100-110V0"/>`).join("")}</svg>`));

  /* the number of courses counts up when it is first seen */
  $$(".total").forEach(t => {
    const end = +t.textContent;
    new IntersectionObserver((all, io) => {
      if (!all.some(x => x.isIntersecting)) return;
      io.disconnect();
      const from = performance.now(), go = now => { const k = Math.min(1, (now - from) / 1400); t.textContent = Math.round(end * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(go); };
      requestAnimationFrame(go);
    }).observe(t);
  });

  /* the photos in the opening lean a little towards the pointer, so the arches look deep */
  const deep = $(".arcade") || $(".top > .arch");
  let tick = 0;
  if (deep && matchMedia("(hover:hover)").matches) addEventListener("pointermove", e => {
    if (tick || scrollY > innerHeight) return;
    tick = requestAnimationFrame(() => { tick = 0; deep.style.setProperty("--x", (e.clientX / innerWidth - .5).toFixed(3)); deep.style.setProperty("--y", (e.clientY / innerHeight - .5).toFixed(3)); });
  }, { passive: true });
}
