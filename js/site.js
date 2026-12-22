const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const calm = document.documentElement.classList.contains("calm");
const page = document.body.dataset.page;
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

/* Side panel, shared by every page. On a computer it is a narrow strip of icons that grows when it is
   pointed at, and pointing at a name shows that page.
   On phones and tablets the same links open as a wall of page pictures. */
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
  menu: "M4 7h16M4 12h16M4 17h16"
};
const icon = name => ICONS[name] ? `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>` : "";
const link = p => `<a href="${p.page}"${p.page === page ? ' aria-current="page"' : ""}${p.inside ? ' class="in"' : p.name === "Apply" ? ' class="btn"' : ""}><img src="assets/pages/${slug(p)}-s.webp" alt="" loading="lazy" decoding="async" width="390" height="488">${icon(p.name)}<span>${p.name}</span></a>`;
/* the countries stay folded under Study Abroad until it is pointed at or tapped */
const inside = PAGES.filter(p => p.inside), firstIn = PAGES.indexOf(inside[0]);
const foldHTML = `<div class="fold${inside.some(p => p.page === page) ? " here" : ""}"><button aria-expanded="false" aria-controls="abroad"><i class="four">${inside.map(p => `<img src="assets/pages/${slug(p)}-s.webp" alt="" loading="lazy" decoding="async">`).join("")}</i>${icon("Study Abroad")}<span>Study Abroad</span></button><div class="inside" id="abroad"><div>${inside.map(link).join("")}</div></div></div>`;
$("#header").innerHTML = `<a class="logo" href="index.html"><img ${pic("assets/img/logo.png", "12rem", "")} alt="The Pacific Kalvin Academy, home"><img class="seal" ${pic("assets/img/crest.png", "5rem", "")} alt=""></a>
  <button class="burger" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Main"><div class="bars" aria-hidden="true">${icon("menu")}<span>Menu</span></div>${PAGES.map((p, i) => i === firstIn ? foldHTML : p.inside ? "" : link(p)).join("")}
  <a class="kept" href="courses.html?saved=1" hidden></a><a class="call" href="${SITE.phoneLink}">${icon("phone")}<span>${SITE.phone}</span></a></nav>`;
saved.show();
{
  const head = $("#header"), burger = $(".burger"), wide = matchMedia("(min-width:1100px) and (hover:hover)");
  const group = $(".fold", head), opener = $("button", group);
  /* the countries and previews only ever open inside the wide panel, so opening one widens it and narrowing it closes the list */
  const fold = on => { if (on && wide.matches) full(true); group.classList.toggle("on", on); opener.setAttribute("aria-expanded", on); };
  const full = on => { head.classList.toggle("full", on); if (!on) fold(false); };
  const menu = on => {
    full(false);
    head.classList.toggle("open", on);
    burger.setAttribute("aria-expanded", on);
    burger.textContent = on ? "Close" : "Menu";
    document.documentElement.classList.toggle("held", on);
    $$("#main, #footer, .wa").forEach(x => { x.inert = on; });
  };
  burger.onclick = () => menu(!head.classList.contains("open"));
  wide.onchange = () => { menu(false); hide(); };

  /* previews */
  document.body.insertAdjacentHTML("beforeend", `<div class="veil"></div><div class="peek" aria-hidden="true"><div class="film">${PAGES.map(p => `<img sizes="calc(100vw - 5.5rem)" data-set="assets/pages/${slug(p)}.webp 1200w, assets/pages/${slug(p)}-1900.webp 1900w, assets/pages/${slug(p)}-2700.webp 2700w" alt="">`).join("")}</div><div class="about"><b></b><span></span><i>Click to open</i></div></div>`);
  const peek = $(".peek"), pics = $$(".film img", peek), links = PAGES.map(p => $(`nav a[href="${p.page}"]`, head));
  let now = -1, timer, busy = false, arrived = false;
  try { arrived = !!sessionStorage.getItem("tpk-arrived"); sessionStorage.removeItem("tpk-arrived"); } catch { /* storage is off */ }
  /* a picture that is leaving stays where it had moved to while it fades */
  const rest = () => { if (now >= 0) pics[now].style.transform = getComputedStyle(pics[now]).transform; };
  const show = i => {
    clearTimeout(timer);
    if (i === now || busy) return;
    /* just arrived through the panel: do not cover the new page with its own picture */
    if (PAGES[i].page === page && arrived) return hide();
    arrived = false;
    full(true);
    rest();
    now = i;
    const p = PAGES[i];
    pics[i].style.transform = "";
    pics[i].srcset ||= pics[i].dataset.set;
    pics.forEach((x, k) => x.classList.toggle("on", k === i));
    links.forEach((x, k) => x.classList.toggle("seen", k === i));
    $("b", peek).textContent = p.inside ? `Study in ${p.name}` : p.name;
    $("span", peek).textContent = p.note;
    $("i", peek).textContent = p.page === page ? "You are here" : "Click to open";
    peek.classList.add("on");
  };
  const hide = () => { clearTimeout(timer); if (busy) return; rest(); now = -1; peek.classList.remove("on"); links.forEach(x => x.classList.remove("seen")); };
  const later = (f, t) => { clearTimeout(timer); timer = setTimeout(f, t); };
  /* the picture grows until it is the page, then the page itself opens */
  const jump = i => {
    if (busy) return;
    const go = () => {
      try { sessionStorage.setItem("tpk-arrived", 1); } catch { /* storage is off */ }
      location.href = PAGES[i].page;
      /* the page never came: put the panel back to work */
      setTimeout(() => { busy = false; peek.getAnimations({ subtree: true }).forEach(x => x.cancel()); peek.classList.remove("grow"); hide(); }, 8000);
    };
    if (calm || now !== i || !pics[i].complete) return go();
    const a = peek.getBoundingClientRect(), left = parseFloat(getComputedStyle(document.body).paddingLeft), w = innerWidth - left, size = a.width / w, pic = pics[i];
    const moved = new DOMMatrix(getComputedStyle(pic).transform).m42 / size, ease = { duration: 560, easing: "cubic-bezier(.45,0,.1,1)", fill: "forwards" };
    busy = true;
    full(false);
    peek.classList.add("grow");
    pic.animate([{ transform: `translateY(${moved}px)` }, { transform: "none" }], ease);
    peek.animate([
      { transform: `translate(${a.left - left}px,${a.top}px) scale(${size})`, clipPath: `inset(0 0 ${Math.max(0, innerHeight - a.height / size)}px)` },
      { transform: "none", clipPath: "inset(0 0 0px)" }
    ], ease).onfinish = go;
  };
  /* names below the countries would jump away from the pointer if the list closed at once,
     so it closes when the pointer goes to a name above it or leaves the panel */
  const away = () => { hide(); if (!wide.matches || busy) return; if (!$(":focus-visible", group)) fold(false); if (!$(":focus-visible", head)) full(false); };
  let finger = false;
  opener.onpointerenter = e => { if (wide.matches && e.pointerType !== "touch") later(() => { fold(true); hide(); }, 120); };
  opener.onpointerdown = e => { finger = e.pointerType === "touch"; };
  opener.onclick = e => { if (wide.matches) full(true); fold(wide.matches && e.detail && !finger ? true : !group.classList.contains("on")); };
  group.onfocusout = e => { if (wide.matches && e.relatedTarget && !group.contains(e.relatedTarget)) fold(false); };
  links.forEach((a, i) => {
    a.onpointerenter = e => { if (wide.matches && e.pointerType !== "touch") later(() => { if (i < firstIn) fold(false); show(i); }, now < 0 ? 240 : 40); };
    a.onfocus = () => { if (wide.matches && a.matches(":focus-visible")) show(i); };
    a.onblur = () => later(hide, 120);
    a.onclick = e => {
      if (!wide.matches || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      if (PAGES[i].page === page && !location.search) { e.preventDefault(); hide(); scrollTo({ top: 0 }); return; }
      e.preventDefault();
      jump(i);
    };
  });
  $(".logo").onpointerenter = $(".kept").onpointerenter = $(".call").onpointerenter = $(".bars").onpointerenter = () => { if (wide.matches) later(() => { hide(); fold(false); }, 120); };
  /* "move" as well as "enter": the pointer may already be over the panel when the page opens */
  head.onpointerenter = e => { if (e.pointerType !== "touch") clearTimeout(timer); };
  head.onpointermove = e => { if (wide.matches && !busy && e.pointerType !== "touch" && !head.classList.contains("full")) full(true); };
  /* once the page has settled, load the pictures one by one, so that the first preview opens without waiting */
  const fetchAll = async () => { for (const x of pics) { while (head.classList.contains("full")) await new Promise(r => setTimeout(r, 400)); if (!wide.matches) return; x.srcset ||= x.dataset.set; await x.decode().catch(() => {}); } };
  addEventListener("load", () => setTimeout(fetchAll, 600));
  head.onfocusin = () => { if (wide.matches && $(":focus-visible", head)) full(true); };
  head.onfocusout = e => { if (wide.matches && !head.contains(e.relatedTarget) && !head.matches(":hover")) later(away, 120); };
  document.addEventListener("pointerdown", e => { if (wide.matches && !head.contains(e.target) && !peek.contains(e.target)) away(); });
  head.onpointerleave = () => { arrived = false; later(away, 320); };
  peek.onpointerenter = () => clearTimeout(timer);
  peek.onpointerleave = () => later(away, 320);
  peek.onclick = () => { if (now < 0) return; if (PAGES[now].page === page) away(); else jump(now); };
  addEventListener("keydown", e => { if (e.key !== "Escape") return; hide(); if (group.contains(document.activeElement)) opener.focus(); fold(false); if (wide.matches) full(false); if (head.classList.contains("open")) { menu(false); burger.focus(); } });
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
  box.innerHTML = SLIDES.map((c, i) => `<button class="bay" aria-label="Show ${c.job}">${photo(c.image, "(max-width:560px) 110vw, (max-width:960px) 100vw, (min-width:3200px) 1800px, (min-width:2200px) 1260px, max(50vw, 900px)", `style="object-position:${c.focus}" ${i ? 'fetchpriority="low"' : 'fetchpriority="high"'}`)}</button>`).join("");
  const bays = $$(".bay", box);
  let now = 0, play = !calm, spent = 0;
  const show = i => {
    now = i % bays.length; spent = 0;
    bays.forEach((x, k) => { x.classList.toggle("on", k === now); x.setAttribute("aria-pressed", k === now); });
    role.innerHTML = `<b>${SLIDES[now].job}</b>`;
  };
  const label = () => { hold.classList.toggle("off", !play); hold.setAttribute("aria-label", play ? "Pause slideshow" : "Play slideshow"); };
  bays.forEach((x, i) => { x.onclick = () => show(i); });
  hold.onclick = () => { play = !play; label(); };
  show(0); label();
  setInterval(() => { if (play && !document.hidden && scrollY < innerHeight && (spent += 250) >= 4500) show(now + 1); }, 250);
}

/* Video player */
function setVideo(box, src, poster, title, autoplay) {
  /* the still picture before playing: a size that suits this screen */
  const name = poster.split("/").pop().split(".")[0], need = box.clientWidth * Math.min(devicePixelRatio || 1, 2);
  if (COPIES[name]) poster = `assets/img/${name}-${(COPIES[name].find(([, real]) => real >= need) || COPIES[name].at(-1))[0]}.webp`;
  box.innerHTML = `<video playsinline preload="none" poster="${poster}" src="${src}" aria-label="${title}"></video>
    <button class="play"><span><span class="tri"></span></span><span class="sr">Play ${title}</span></button>`;
  const v = $("video", box), b = $(".play", box);
  /* our own buttons: play, sound and full screen, with no timeline */
  const mark = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const flip = () => { if (v.paused) v.play().catch(() => {}); else v.pause(); };
  const start = () => {
    b.hidden = true;
    box.insertAdjacentHTML("beforeend", `<div class="deck"><button></button><button></button><button aria-label="Full screen">${mark("M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5")}</button></div>`);
    const [go, sound, big] = $$(".deck button", box);
    let timer, asleep = false;
    const wake = () => {
      box.classList.remove("quiet");
      clearTimeout(timer);
      timer = setTimeout(() => { if (!v.paused && !$(".deck :focus-visible", box)) box.classList.add("quiet"); }, 2400);
    };
    const draw = () => {
      go.innerHTML = mark(v.paused ? "M8 5v14l11-7Z" : "M8 5v14M16 5v14");
      go.setAttribute("aria-label", v.paused ? "Play" : "Pause");
      sound.innerHTML = mark("M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" + (v.muted ? "M16 9.5l5 5M21 9.5l-5 5" : "M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"));
      sound.setAttribute("aria-label", v.muted ? "Turn sound on" : "Turn sound off");
      wake();
    };
    go.onclick = flip;
    /* on a touch screen the first tap only brings the buttons back */
    v.onpointerdown = e => { asleep = e.pointerType === "touch" && box.classList.contains("quiet"); };
    v.onclick = () => { if (!asleep) flip(); wake(); };
    sound.onclick = () => { v.muted = !v.muted; };
    big.onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    };
    v.onplay = v.onpause = v.onended = v.onvolumechange = draw;
    box.onpointermove = e => { if (e.pointerType !== "touch") wake(); };
    box.onfocusin = wake;
    draw();
    flip();
  };
  box.classList.remove("quiet");
  b.onclick = () => { start(); $(".deck button", box).focus({ preventScroll: true }); };
  if (autoplay) start();
}

/* Sample lessons */
if ($("#lessons")) {
  const list = $("#lessons");
  list.innerHTML = LESSONS.map((l, i) => `<li><button><span>${i + 1}</span><span>${l.title}</span></button></li>`).join("");
  const show = (i, play) => {
    const l = LESSONS[i];
    setVideo($("#c-player"), l.video, l.image, l.title, play);
    $$("button", list).forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  };
  $$("button", list).forEach((b, i) => b.onclick = () => show(i, true));
  show(0);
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
