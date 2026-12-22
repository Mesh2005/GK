const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const calm = document.documentElement.classList.contains("calm");
const page = document.body.dataset.page;
const query = new URLSearchParams(location.search);
const tint = c => document.documentElement.style.setProperty("--tint", c.tint);

/* Menu and footer, shared by every page */
const NAV = [["courses.html", "Courses"], ["about.html", "About"], ["staff.html", "Staff"], ["contact.html", "Contact"]];
/* Every photo has lighter copies (name-500.webp and so on). The browser picks the one that fits the screen.
   A photo that is not in this list is simply loaded as it is, so give a new photo a new file name. */
const COPIES = {"crest":[[300,300]],"abeysinghe":[[300,300],[700,522]],"iau":[[300,182]],"chandrarajan":[[300,300],[700,700]],"canada":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1900]],"kalaielan":[[300,300],[700,700]],"logo":[[300,300]],"india":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1900]],"business":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,2600]],"mathuja":[[300,300],[700,700]],"childhood":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,2600]],"it":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,2600]],"dubai":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1900]],"student-s":[[300,300],[700,700]],"ugc":[[300,226]],"sankalpana":[[300,300],[700,700]],"wes":[[300,300]],"whed":[[300,300]],"wijesinghe":[[300,300],[700,700]],"student":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1800]],"nursing":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,2600]],"malaysia":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1900]]};
const pic = (src, sizes, extra = 'loading="lazy"') => {
  const name = src.split("/").pop().split(".")[0], list = COPIES[name];
  return `src="${src}" ${list ? `srcset="${list.map(([w, real]) => `assets/img/${name}-${w}.webp ${real}w`).join(", ")}" sizes="${sizes}"` : ""} decoding="async" ${extra}`;
};
const CARD = "(max-width: 900px) 100vw, 25vw";
const abroad = COUNTRIES.map(c => `<a class="card" href="${c.page}" style="--c:#eef3f6"${page === c.page ? ' aria-current="page"' : ""}><img ${pic(c.image, CARD)} alt=""><span><b>Study in ${c.name}</b><small>${c.note}</small></span></a>`).join("");
const atAbroad = COUNTRIES.some(c => c.page === page);
const atCourses = page === "courses.html" || COURSES.some(c => c.page === page);
const cards = COURSES.map(c => `<a class="card" href="${c.page}" style="--c:${c.tint}"><img ${pic(c.image, CARD)} alt="" style="object-position:${c.fx} ${c.fy}"><span><b>${c.name}</b><small>${c.levels[0].short} to ${c.levels.at(-1).short}</small></span></a>`).join("");
$("#header").innerHTML = `<a class="skip" href="#main">Skip to content</a>
  <div class="bar">
    <a class="logo" href="index.html"><img ${pic("assets/img/logo.png", "8rem", "")} alt="The Pacific Kalvin Academy, home"></a>
    <nav id="nav" aria-label="Main"><span class="glide"></span>
      <button class="item" aria-expanded="false" aria-controls="mega-courses"${atCourses ? ' aria-current="true"' : ""}>Courses<i></i></button>
      <button class="item" aria-expanded="false" aria-controls="mega-abroad"${atAbroad ? ' aria-current="true"' : ""}>Study Abroad<i></i></button>
      ${NAV.slice(1).map(([h, t]) => `<a class="item" href="${h}"${page === h ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
    </nav>
    <div class="act"><a class="tel" href="${SITE.phoneLink}">${SITE.phone}</a><a class="btn" href="apply.html">Apply</a></div>
    <button class="burger" aria-label="Open menu" aria-haspopup="dialog"><i></i></button>
    <div class="mega" id="mega-abroad"><div class="cards">${abroad}</div></div>
    <div class="mega" id="mega-courses"><div class="cards">${cards}</div>
      <div class="mega-foot"><a class="link" href="courses.html">See all courses</a><a class="link" href="index.html#find">Help me choose a level</a></div></div>
  </div>`;
document.body.insertAdjacentHTML("beforeend", `<dialog id="menu" aria-label="Menu">
  <div class="menu-top"><a class="logo" href="index.html"><img ${pic("assets/img/logo.png", "8rem", "")} alt="The Pacific Kalvin Academy, home"></a><button class="burger x" aria-label="Close menu"><i></i></button></div>
  <nav aria-label="Mobile"><a href="courses.html" style="--i:0"${atCourses ? ' aria-current="true"' : ""}>Courses</a>
    <details style="--i:1"${atAbroad ? " open" : ""}><summary${atAbroad ? ' aria-current="true"' : ""}>Study Abroad</summary><div>${COUNTRIES.map(c => `<a href="${c.page}"${page === c.page ? ' aria-current="page"' : ""}><img ${pic(c.image, "4rem")} alt="">${c.name}</a>`).join("")}</div></details>
    ${NAV.slice(1).map(([h, t], i) => `<a href="${h}" style="--i:${i + 2}"${page === h ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  <div class="cards">${cards.replaceAll(CARD, "4rem")}</div>
  <div class="menu-act"><a class="btn white" href="apply.html">Apply</a><a class="btn line" href="${SITE.phoneLink}">Call</a><a class="btn line" href="https://wa.me/${SITE.whatsapp}">WhatsApp</a></div>
</dialog>`);
{
  const head = $("#header"), nav = $("#nav"), glide = $(".glide"), menu = $("#menu"), tops = $$("button.item", nav);
  /* the highlight slides to whichever link you point at, and rests on the current page */
  const rest = $("[aria-current]", nav);
  const slide = el => {
    $$(".item", nav).forEach(x => x.classList.toggle("lit", x === el));
    glide.style.opacity = el ? 1 : 0;
    if (el) { glide.style.width = el.offsetWidth + "px"; glide.style.transform = `translateX(${el.offsetLeft}px)`; }
  };
  let shown = null, timer, byHover = 0;
  const isOpen = () => !!shown;
  const home = () => slide(shown || rest);
  const setMega = btn => {
    clearTimeout(timer);
    shown = btn;
    tops.forEach(t => { t.setAttribute("aria-expanded", t === btn); $("#" + t.getAttribute("aria-controls")).classList.toggle("on", t === btn); });
    home();
  };
  const later = e => { if (e.pointerType === "mouse") timer = setTimeout(() => setMega(null), 220); };
  $$(".item", nav).forEach(x => {
    const top = tops.includes(x);
    x.onpointerenter = e => {
      if (e.pointerType === "mouse") {
        clearTimeout(timer);
        if (top && shown !== x) { byHover = performance.now(); setMega(x); }
        if (!top && shown) setMega(null);
      }
      slide(x);
    };
    x.onfocus = () => slide(x);
    if (!top) return;
    x.onpointerleave = later;
    /* a click straight after hovering must not shut the panel the hover just opened */
    x.onclick = () => { if (performance.now() - byHover > 500) setMega(shown === x ? null : x); };
  });
  nav.onpointerleave = home;
  nav.addEventListener("focusout", home);
  $$(".mega").forEach(m => { m.onpointerenter = () => clearTimeout(timer); m.onpointerleave = later; });
  addEventListener("keydown", e => { if (e.key === "Escape" && shown) { const b = shown; setMega(null); b.focus(); } });
  document.addEventListener("pointerdown", e => { if (shown && !e.target.closest(".bar")) setMega(null); });
  head.addEventListener("focusout", e => { if (shown && e.relatedTarget && e.relatedTarget !== shown && !e.relatedTarget.closest(".mega.on")) setMega(null); });
  $(".burger", head).onclick = () => menu.showModal();
  $(".x", menu).onclick = () => menu.close();
  $$("a", menu).forEach(a => a.addEventListener("click", () => menu.close()));
  matchMedia("(min-width: 901px)").onchange = () => { if (menu.open) menu.close(); home(); };
  addEventListener("resize", home);
  document.fonts.ready.then(home);
  home();
  /* step aside while reading down, come back on the way up */
  let was = scrollY;
  addEventListener("scroll", () => {
    if (Math.abs(scrollY - was) < 8) return;
    if (shown) setMega(null);
    const away = scrollY > was && scrollY > 90 && !isOpen() && !head.contains(document.activeElement?.closest(":focus-visible"));
    head.classList.toggle("up", away);
    was = scrollY;
  }, { passive: true });
}
$("#footer").innerHTML = `<div class="foot">
    <img ${pic("assets/img/crest.png", "9rem")} alt="">
    <div><h2>Courses</h2>${COURSES.map(c => `<a href="${c.page}">${c.name}</a>`).join("")}</div>
    <div><h2>Study Abroad</h2>${COUNTRIES.map(c => `<a href="${c.page}">${c.name}</a>`).join("")}</div>
    <div><h2>Academy</h2><a href="about.html">About us</a><a href="staff.html">Staff</a><a href="apply.html">Apply</a></div>
    <div><h2>Talk to us</h2><a href="${SITE.phoneLink}">${SITE.phone}</a><a href="https://wa.me/${SITE.whatsapp}">WhatsApp</a><p>${SITE.hours}</p></div>
  </div><p class="legal">The Pacific Kalvin Academy is part of GK Vector Prime Enterprises Pvt Ltd.</p>`;
document.body.insertAdjacentHTML("beforeend", `<a class="btn wa" href="${waLink("Hello, I would like to ask about a course.")}" target="_blank" rel="noopener">Chat on WhatsApp</a>`);

/* Video player */
function setVideo(box, src, poster, title, autoplay) {
  /* the still picture before playing: a size that suits this screen */
  const name = poster.split("/").pop().split(".")[0], need = box.clientWidth * Math.min(devicePixelRatio || 1, 2);
  if (COPIES[name]) poster = `assets/img/${name}-${(COPIES[name].find(([, real]) => real >= need) || COPIES[name].at(-1))[0]}.webp`;
  box.innerHTML = `<video playsinline preload="none" poster="${poster}" src="${src}" aria-label="${title}"></video>
    <button class="play"><span><span class="tri"></span></span><span class="sr">Play ${title}</span></button>`;
  const v = $("video", box), b = $(".play", box);
  const start = () => { b.remove(); v.controls = true; v.play().catch(() => {}); };
  b.onclick = () => { start(); v.focus(); };
  if (autoplay) start();
}

/* Opening: "Become a ..." with four panels that open in turn */
if ($("#panels")) {
  const box = $("#panels"), roll = $("#roll"), TIME = 4000;
  let now = -1, playing = !calm, spent = 0, last = performance.now();
  box.innerHTML = COURSES.map((c, i) => `<div class="panel" style="--fx:${c.fx};--fy:${c.fy}">
      <img ${pic(c.image, "(max-width: 900px) 120vw, 68vw", i ? 'fetchpriority="low"' : 'fetchpriority="high"')} alt="">
      <button class="hit">${c.name}</button>
      <div class="cap"><p>${c.summary}</p><a class="btn white see" href="${c.page}">See the course</a></div>
    </div>`).join("") + `<button class="hold"></button>`;
  const panels = $$(".panel", box), hold = $(".hold", box);
  const show = i => {
    now = i % COURSES.length; spent = 0;
    const c = COURSES[now];
    panels.forEach((p, k) => p.classList.toggle("on", k === now));
    roll.innerHTML = [...c.job].map((l, k) => `<span style="--c:${k}">${l}</span>`).join("");
    tint(c);
  };
  const setPlaying = p => { playing = p; hold.classList.toggle("paused", !p); hold.setAttribute("aria-label", p ? "Pause slideshow" : "Play slideshow"); };
  panels.forEach((p, i) => {
    $(".hit", p).onclick = () => { show(i); $(".see", p).focus({ preventScroll: true }); };
  });
  hold.onclick = () => setPlaying(!playing);
  /* it keeps playing under the mouse; it only waits for someone moving through it with the Tab key */
  let tabbing = false;
  addEventListener("keydown", e => { if (e.key === "Tab") tabbing = true; });
  addEventListener("pointerdown", () => tabbing = false);
  show(0); setPlaying(playing);
  const tick = t => {
    const dt = Math.min(t - last, 100); last = t;
    const reading = tabbing && document.activeElement?.closest?.(".cap");
    if (playing && !reading && scrollY < innerHeight * .7 && (spent += dt) > TIME) show(now + 1);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* Statement: split into words */
if ($("#say")) {
  const walk = n => {
    [...n.childNodes].forEach(k => {
      if (k.nodeType === 3) k.replaceWith(...k.textContent.split(/(\s+)/).map(w => {
        if (!w.trim()) return w;
        const s = document.createElement("span"); s.textContent = w; return s;
      }));
    });
  };
  walk($("#say"));
}

/* Finder sentence */
if ($("#f-done")) {
  const done = ["O/L", "A/L", "a diploma", "a bachelor's degree", "a master's degree"];
  const a = $("#f-done"), b = $("#f-subject"), out = $("#answer");
  done.forEach((d, i) => a.add(new Option(d, i)));
  COURSES.forEach((c, i) => b.add(new Option(c.id === "it" ? "IT" : c.name.toLowerCase(), i)));
  a.value = 1;
  const draw = user => {
    const c = COURSES[b.value], l = c.levels[c.startAt[a.value]];
    if (user) tint(c);
    out.innerHTML = `<div><p>Start with</p><h3>${l.name}</h3></div><p>${l.time ? `Takes ${l.time}. ` : ""}${l.focus}</p>
      <a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello, I have finished ${done[a.value]} and I am interested in ${l.name} (${c.name}). Can you help me apply?`)}">Ask on WhatsApp</a>`;
  };
  a.onchange = b.onchange = () => draw(true);
  draw();
}

/* Qualification levels, each one step further in */
function levels(el, c) {
  el.innerHTML = c.levels.map((l, i) => `<div class="level" style="--i:${i}"><button aria-expanded="false"><b>${l.short}</b><span>${l.time || ""}</span></button>
    <div class="more"><div><p><strong>${l.name}.</strong> ${l.focus}</p><a class="link" href="apply.html?course=${encodeURIComponent(c.name)}&level=${encodeURIComponent(l.name)}">Apply for this level</a></div></div></div>`).join("");
  const rows = $$(".level", el);
  const open = i => rows.forEach((r, k) => {
    const on = k === i && !r.classList.contains("on");
    r.classList.toggle("on", on);
    $("button", r).setAttribute("aria-expanded", on);
  });
  rows.forEach((r, i) => $("button", r).onclick = () => open(i));
  open(0);
}
if ($("#pick")) {
  const pick = $("#pick");
  pick.innerHTML = COURSES.map(c => `<button>${c.name}</button>`).join("");
  const show = (i, user) => {
    $$("button", pick).forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    levels($("#levels"), COURSES[i]);
    if (user) { const a = $("#pick-art"); a.classList.remove("go"); drawArt(a, COURSES[i].id); void a.offsetWidth; a.classList.add("go"); }
    if (user) tint(COURSES[i]);
  };
  $$("button", pick).forEach((b, i) => b.onclick = () => show(i, true));
  show(0);
}

/* Moving rows of programmes */
$$(".belts").forEach(b => {
  const names = [...new Set(DEGREES.slice(0, 7).flatMap(g => g.items.map(x => x.replace(/, \d.*$/, ""))))];
  const half = Math.ceil(names.length / 2);
  b.innerHTML = [names.slice(0, half), names.slice(half)].map((r, i) =>
    `<div class="belt${i ? " back" : ""}">${[...r, ...r].map(n => `<span>${n}</span>`).join("")}</div>`).join("");
});

/* Courses page */
if ($("#course-list")) $("#course-list").innerHTML = COURSES.map(c => `<a class="course rise" href="${c.page}">
  <img ${pic(c.image, "100vw")} alt="" style="object-position:50% ${c.fy}"><div><div><h2>${c.name}</h2><p class="lead">${c.summary}</p></div><span class="btn white">See the course</span></div></a>`).join("");

/* Single course page */
if ($("#course")) {
  const c = COURSES.find(x => x.page === page);
  tint(c);
  const list = $("#lessons"), all = c.lessons.map(l => typeof l === "string" ? { title: l } : l);
  list.innerHTML = all.map((l, i) => `<li><button><span>${i + 1}</span><span>${l.title}</span></button></li>`).join("");
  const show = (i, play) => {
    setVideo($("#c-player"), all[i].video || c.sample, c.image, all[i].title, play);
    $$("button", list).forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  };
  $$("button", list).forEach((b, i) => b.onclick = () => show(i, true));
  show(0);
  levels($("#levels"), c);
}

/* Degree search */
if ($("#degrees")) {
  const draw = () => {
    const q = $("#q").value.trim().toLowerCase();
    let n = 0;
    $("#degrees").innerHTML = DEGREES.map(g => {
      const items = g.items.filter(x => `${g.group} ${x}`.toLowerCase().includes(q));
      n += items.length;
      return items.length ? `<section><h3>${g.group}</h3><p>${g.note}</p><ul>${items.map(x => `<li>${x}</li>`).join("")}</ul></section>` : "";
    }).join("");
    $("#count").textContent = n ? `${n} ${n === 1 ? "programme" : "programmes"}` : "No programme matches that search. Try a shorter word, or ask us on WhatsApp.";
  };
  $("#q").oninput = draw;
  draw();
}

/* Question form: opens WhatsApp with the message written */
if ($("#apply")) {
  const f = $("#apply"), sel = f.course, wanted = query.get("course");
  const opts = [...COURSES.map(c => c.name), ...COUNTRIES.map(c => `Study in ${c.name}`), "Scholarship", "Not sure yet"];
  if (wanted && !opts.includes(wanted)) opts.unshift(wanted);
  opts.forEach(o => sel.add(new Option(o, o)));
  if (wanted) sel.value = wanted;
  f.onsubmit = e => {
    e.preventDefault();
    const m = f.message.value.trim();
    window.open(waLink(`Hello, my name is ${f.fullname.value.trim()}. I am interested in: ${sel.value}.${m ? " " + m : ""}`), "_blank", "noopener");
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

  /* the level list follows the subject, and links can fill in both */
  COURSES.forEach(c => f.subject.add(new Option(c.name, c.name)));
  COUNTRIES.forEach(c => f.place.add(new Option(c.name, c.name)));
  $("#programmes").innerHTML = DEGREES.flatMap(g => g.items.map(x => `<option value="${g.group}: ${x.replace(/, \d.*$/, "")}">`)).join("");
  const fillLevels = () => {
    const c = COURSES.find(x => x.name === f.subject.value);
    f.level.length = 0;
    f.level.add(new Option("Not sure, please advise me", "Not sure"));
    if (c) c.levels.forEach(l => f.level.add(new Option(l.name, l.name)));
  };
  const showProgramme = () => { $("#programme-box").hidden = f.place.value !== "India"; };
  const pre = (field, value) => { if (value && [...field.options].some(o => o.value === value)) field.value = value; };
  pre(f.subject, query.get("course")); fillLevels();
  pre(f.level, query.get("level")); pre(f.place, query.get("where")); showProgramme();
  f.subject.onchange = fillLevels;
  f.place.onchange = showProgramme;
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
    [1, "Subject", f.subject.value], [1, "Level", f.level.value], [1, "Where", f.place.value],
    ...(f.place.value === "India" && f.programme.value.trim() ? [[1, "Programme", f.programme.value.trim()]] : []),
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
      $(".mail-top", done).textContent = `New application: ${f.fullname.value.trim()}, ${f.subject.value}`;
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

/* Country pages: each subject opens a ready-written WhatsApp question */
if ($("#ask-subject")) {
  const box = $("#ask-subject"), place = box.dataset.country;
  box.innerHTML = COURSES.map(c => `<a href="${waLink(`Hello, I would like to study ${c.id === "it" ? "IT" : c.name.toLowerCase()} in ${place}. What are my options?`)}" target="_blank" rel="noopener" style="--c:${c.tint}">${c.name}</a>`).join("");
  $("#others").innerHTML = COUNTRIES.filter(c => c.name !== place).map(c => `<a class="card" href="${c.page}" style="--c:#eef3f6"><img ${pic(c.image, CARD)} alt=""><span><b>Study in ${c.name}</b><small>${c.note}</small></span></a>`).join("");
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
  $$("button", asks).forEach((b, i) => b.onclick = () => ask(i));
  ask(0, true);
}

/* Drawings. Lines marked d draw themselves when they come into view; f shapes fade in behind them. */
const ART = {
  nursing: `<circle class="f" cx="178" cy="150" r="34"/><path class="d" d="M52 28H40v52a44 44 0 0 0 88 0V28h-12"/><path class="d" d="M84 124v26a47 47 0 0 0 94 0v-2"/><circle class="d" cx="178" cy="132" r="17"/><path class="d thin" d="M20 218h52l10-22 16 40 14-30 8 12h100"/><path class="pulse" pathLength="1" d="M20 218h52l10-22 16 40 14-30 8 12h100"/>`,
  it: `<rect class="f" x="42" y="76" width="156" height="104" rx="10"/><rect class="d" x="26" y="40" width="188" height="148" rx="16"/><path class="d" d="M26 74h188"/><path class="d thin" d="M46 57h2M64 57h2M82 57h2"/><path class="d" d="M84 106 62 130l22 24M112 158l16-56"/><path class="blink" d="M150 152h32"/><path class="d" d="M88 216h64"/>`,
  business: `<path class="f" d="M46 150h30v50H46zM102 116h30v84h-30zM158 82h30v118h-30z"/><path class="d" d="M24 200h192"/><path class="d" d="M46 200v-50h30v50"/><path class="d" d="M102 200v-84h30v84"/><path class="d" d="M158 200V82h30v118"/><path class="d" d="M36 112 92 72l28 14 72-52"/><path class="d" d="M166 32h28v28"/>`,
  childhood: `<rect class="f" x="30" y="136" width="70" height="70" rx="8"/><rect class="f" x="108" y="136" width="70" height="70" rx="8"/><rect class="d" x="30" y="136" width="70" height="70" rx="8"/><rect class="d" x="108" y="136" width="70" height="70" rx="8"/><rect class="d" x="69" y="58" width="70" height="70" rx="8"/><path class="d thin" d="M90 112l14-38 14 38M95 100h18"/><path class="d thin" d="M54 152v38h12a10 10 0 0 0 0-20H54h9a9 9 0 0 0 0-18z"/><path class="d thin" d="M157 160a17 17 0 1 0 0 22"/><g class="hop"><circle class="d" cx="204" cy="186" r="20"/><path class="d thin" d="M185 180q19 12 38 0"/></g>`,
  mentor: `<path class="way" d="M10 96C50 96 50 28 100 28s50 62 100 62 60-34 90-58"/><path class="d" d="M10 96C50 96 50 28 100 28s50 62 100 62 60-34 90-58"/><circle class="walk one" r="10"/><circle class="walk two" r="10"/>`,
  career: `<path class="d" d="M10 112h56V88h56V64h56V40h56"/><path class="d" d="M214 40V6l36 11-36 11"/><circle class="climb" r="9"/>`,
  choose: `<rect class="d" x="14" y="12" width="68" height="72" rx="10"/><path class="d" d="M28 34l5 5 9-10M52 34h16M28 60l5 5 9-10M52 60h16"/>`,
  send: `<path class="d" d="M20 12h36l20 20v52H20z"/><path class="d" d="M56 12v20h20"/><path class="d up" d="M48 72V46M37 56l11-11 11 11"/>`,
  talk: `<path class="d" d="M12 14h50a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H32L18 64V52h-6a0 0 0 0 1 0 0z"/><path class="d" d="M82 36a6 6 0 0 1 4 6v28a6 6 0 0 1-6 6h-4v12L62 76H42"/><path class="d" d="M26 33h.1M40 33h.1M54 33h.1"/>`,
  learn: `<rect class="d" x="10" y="16" width="76" height="52" rx="8"/><path class="d" d="M42 31v22l18-11z"/><path class="d" d="M30 84h36"/>`
};
const drawArt = (box, id) => {
  const wide = { mentor: "0 0 300 124", career: "0 0 262 124" }[id] || (["choose", "send", "talk", "learn"].includes(id) ? "0 0 96 96" : "0 0 240 240");
  let n = 0;
  box.innerHTML = `<svg viewBox="${wide}" aria-hidden="true">${ART[id].replace(/class="d/g, () => `pathLength="1" style="--n:${n++}" class="d`)}</svg>`;
};
{
  const watch = new IntersectionObserver(es => es.forEach(e => {
    const x = e.target;
    if (x.matches(".map")) {
      if (e.isIntersecting) x.classList.add("go");
      if (!calm) x[e.isIntersecting ? "unpauseAnimations" : "pauseAnimations"]();
      return;
    }
    /* loops rest while they are off screen */
    x.classList.toggle("rest", !e.isIntersecting);
    if (e.isIntersecting && !x.classList.contains("go")) { x.classList.add("go"); if (x.dataset.count && !calm) count(x); }
  }), { threshold: .25 });
  const count = x => {
    const to = +x.dataset.count, from = performance.now();
    const tick = t => {
      const p = Math.min(1, Math.max(0, (t - from) / 1500));
      x.textContent = Math.round(to * (1 - (1 - p) ** 3)) + "%";
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  $$("[data-art]").forEach(x => { drawArt(x, x.dataset.art); watch.observe(x); });
  $$("[data-count]").forEach(x => watch.observe(x));
  const map = $(".map");
  if (map) {
    /* phones show the Asian side of the map, larger; the route to Canada leaves on the left */
    const small = matchMedia("(max-width: 900px)"), tag = $(".t-canada .tag", map);
    const fit = () => {
      map.setAttribute("viewBox", small.matches ? "838 118 462 300" : "0 0 1300 425");
      tag.setAttribute("transform", small.matches ? "translate(648 56)" : "");
    };
    small.onchange = fit; fit();
    map.pauseAnimations();
    watch.observe(map);
  }
}

/* Scroll movement */
{
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -40px 0px" });
  $$(".rise").forEach(x => io.observe(x));
  const words = $$("#say > *"), say = $("#say"), zooms = $$(".zoom");
  const onScroll = () => {
    $(".wa").classList.toggle("away", !!$("#panels") && scrollY < innerHeight * .6);
    if (calm) return;
    const h = innerHeight;
    if (say) {
      const r = say.getBoundingClientRect(), p = (h * .88 - r.top) / (r.height + h * .3);
      words.forEach((w, i) => w.style.setProperty("--o", Math.max(0, Math.min(1, p * words.length * 1.1 - i))));
    }
    zooms.forEach(z => { const r = z.getBoundingClientRect(); z.style.setProperty("--z", Math.max(0, Math.min(1, (h - r.top) / (h * .75)))); });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
}
