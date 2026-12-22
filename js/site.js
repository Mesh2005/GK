const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const calm = document.documentElement.classList.contains("calm");
const page = document.body.dataset.page;
const query = new URLSearchParams(location.search);

/* Every photo has lighter copies (name-500.webp and so on). The browser picks the one that fits the screen.
   A photo that is not in this list is simply loaded as it is, so give a new photo a new file name. */
const COPIES = {"crest":[[300,300]],"abeysinghe":[[300,300],[700,522]],"iau":[[300,182]],"chandrarajan":[[300,300],[700,700]],"canada":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1900]],"kalaielan":[[300,300],[700,700]],"logo":[[300,300]],"india":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1900]],"business":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,2600]],"mathuja":[[300,300],[700,700]],"childhood":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,2600]],"it":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,2600]],"dubai":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1900]],"student-s":[[300,300],[700,700]],"ugc":[[300,226]],"sankalpana":[[300,300],[700,700]],"wes":[[300,300]],"whed":[[300,300]],"wijesinghe":[[300,300],[700,700]],"student":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1800]],"nursing":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,2600]],"malaysia":[[500,500],[800,800],[1200,1200],[1600,1600],[2600,1900]]};
const pic = (src, sizes, extra = 'loading="lazy"') => {
  const name = src.split("/").pop().split(".")[0], list = COPIES[name];
  return `src="${src}" ${list ? `srcset="${list.map(([w, real]) => `assets/img/${name}-${w}.webp ${real}w`).join(", ")}" sizes="${sizes}"` : ""} decoding="async" ${extra}`;
};
const photo = (src, sizes, extra = 'loading="lazy"') => `<img ${pic(src, sizes, extra)} alt="">`;
const object = (name, sizes) => `<img src="assets/3d/${name}-600.webp" srcset="assets/3d/${name}-600.webp 600w, assets/3d/${name}-1200.webp 1200w" sizes="${sizes}" alt="" loading="lazy" decoding="async">`;
const COLOUR = { nursing: "#d9eff3", it: "#e0e8f4", business: "#fdefd0", childhood: "#fde4dd" };

/* Menu and footer, shared by every page */
const here = h => page === h ? ' aria-current="page"' : "";
const inCourses = page === "courses.html" || COURSES.some(c => c.page === page), abroad = COUNTRIES.some(c => c.page === page);
const list = (name, items, on) => `<div class="dd"><button aria-expanded="false"${on ? ' aria-current="true"' : ""}>${name}</button><div class="panel">${items}</div></div>`;
$("#header").innerHTML = `<a href="index.html"><img ${pic("assets/img/logo.png", "8rem", "")} alt="The Pacific Kalvin Academy, home"></a>
  <nav aria-label="Main"><a href="index.html"${here("index.html")}>Home</a>
  ${list("Courses", COURSES.map(c => `<a href="${c.page}"${here(c.page)}>${photo(c.image, "4rem")}${c.name}</a>`).join("") + '<a class="all" href="courses.html">See all courses</a>', inCourses)}
  ${list("Study Abroad", COUNTRIES.map(c => `<a href="${c.page}"${here(c.page)}>${photo(c.image, "4rem")}Study in ${c.name}</a>`).join(""), abroad)}
  <a href="about.html"${here("about.html")}>About</a><a href="staff.html"${here("staff.html")}>Staff</a><a href="contact.html"${here("contact.html")}>Contact</a></nav>
  <a class="btn" href="apply.html">Apply</a><button class="burger" aria-label="Menu" aria-expanded="false"></button>`;
{
  const wide = () => innerWidth > 960, all = $$(".dd");
  all.forEach(d => {
    const b = $("button", d);
    let timer, opened = 0;
    const set = on => {
      if (on) all.forEach(x => x !== d && x.close());
      clearTimeout(timer);
      d.classList.toggle("on", on);
      b.setAttribute("aria-expanded", on);
    };
    d.close = () => set(false);
    d.onpointerenter = e => { if (e.pointerType === "mouse" && wide()) { if (!d.classList.contains("on")) opened = Date.now(); set(true); } };
    d.onpointerleave = e => { if (e.pointerType === "mouse" && wide()) timer = setTimeout(() => set(false), 220); };
    /* a click straight after hovering must not shut the list the hover just opened */
    b.onclick = () => { if (Date.now() - opened > 350) set(!d.classList.contains("on")); };
    d.onkeydown = e => { if (e.key === "Escape" && d.classList.contains("on")) { set(false); b.focus(); e.stopPropagation(); } };
    d.onfocusout = e => { if (wide() && e.relatedTarget && !d.contains(e.relatedTarget)) set(false); };
  });
  const head = $("#header"), burger = $(".burger"), menu = on => { head.classList.toggle("open", on); burger.setAttribute("aria-expanded", on); };
  burger.onclick = () => menu(!head.classList.contains("open"));
  addEventListener("pointerdown", e => {
    if (wide() && !e.target.closest(".dd")) all.forEach(d => d.close());
    if (!wide() && !e.target.closest("#header")) menu(false);
  });
  addEventListener("keydown", e => { if (e.key === "Escape" && head.classList.contains("open")) { menu(false); burger.focus(); } });
}
$("#footer").innerHTML = `<img ${pic("assets/img/crest.png", "9rem")} alt="">
  <div><h2>Courses</h2>${COURSES.map(c => `<a href="${c.page}">${c.name}</a>`).join("")}</div>
  <div><h2>Study Abroad</h2>${COUNTRIES.map(c => `<a href="${c.page}">${c.name}</a>`).join("")}</div>
  <div><h2>Academy</h2><a href="about.html">About us</a><a href="staff.html">Staff</a><a href="apply.html">Apply</a></div>
  <div><h2>Talk to us</h2><a href="${SITE.phoneLink}">${SITE.phone}</a><a href="https://wa.me/${SITE.whatsapp}">WhatsApp</a>${SITE.hours.replace(/ (am|pm)/g, "&nbsp;$1")}</div>
  <p>The Pacific Kalvin Academy is part of GK Vector Prime Enterprises Pvt Ltd.</p>`;
if (!["contact.html", "apply.html"].includes(page)) {
  document.body.insertAdjacentHTML("beforeend", `<a class="btn wa" href="${waLink("Hello, I would like to ask about a course.")}" target="_blank" rel="noopener">Chat on WhatsApp</a>`);
  /* it waits until the opening has been read, and steps aside for the footer */
  const wa = $(".wa"), place = () => wa.classList.toggle("away", scrollY < innerHeight * .6 || $("#footer").getBoundingClientRect().top < innerHeight);
  addEventListener("scroll", place, { passive: true });
  place();
}

/* Home */
const land = c => `<a class="land" href="${c.page}">${photo(c.image, "(max-width:960px) 60vw, 40vw")}<div><h3>${c.name}</h3>${c.note}</div></a>`;
if ($("#screen")) {
  /* slideshow on the laptop screen; the headline follows it */
{const s=$("#screen"),n=$("#dots"),role=$("#role");s.innerHTML=COURSES.map((c,i)=>photo(c.image,"(max-width:960px) 60vw, 34vw",`style="--p:50% ${c.fy}" ${i?'fetchpriority="low"':""}`)).join("");n.innerHTML=COURSES.map(c=>`<button aria-label="${c.name}"><i></i></button>`).join("")+'<button class="hold" aria-label="Pause slideshow"></button>';
 const im=$$("img",s),bs=$$("button:not(.hold)",n),h=$(".hold",n);let now=0,play=!calm,left=0;
 const show=i=>{now=i%im.length;left=0;im.forEach((x,k)=>x.classList.toggle("on",k==now));bs.forEach((x,k)=>x.setAttribute("aria-pressed",k==now));role.innerHTML=`<b>${COURSES[now].job}</b><svg viewBox="0 0 200 20" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M3 14C50 3 130 2 197 11"/></svg>`};
 bs.forEach((b,i)=>b.onclick=()=>show(i));const lab=()=>{h.classList.toggle("off",!play);h.setAttribute("aria-label",play?"Pause slideshow":"Play slideshow")};h.onclick=()=>{play=!play;lab()};show(0);lab();setInterval(()=>{if(play&&!document.hidden&&scrollY<innerHeight&&(left+=250)>=4500)show(now+1)},250)}
  $("#courses").innerHTML = COURSES.map(c => `<a class="course" href="${c.page}">${photo(c.image, "(max-width:1180px) 45vw, 25vw", `loading="lazy" style="object-position:${c.fx} ${c.fy}"`)}<div><h3>${c.name}</h3><p>${c.summary}</p><span>${c.levels[0].short} to ${c.levels.at(-1).short}</span></div></a>`).join("");
  $("#lands").innerHTML = COUNTRIES.map(land).join("");
  {const s=$("#stack");s.innerHTML=QUESTIONS.map(x=>`<div class="q"><h3>${x.q}</h3><p>${x.a}</p></div>`).join("");const q=$$(".q",s);let n=0;const d=()=>q.forEach((x,i)=>{const k=(i-n+q.length)%q.length;x.style.setProperty("--k",Math.min(k,2));x.classList.toggle("on",!k);x.setAttribute("aria-hidden",!!k);if(k>2)x.style.zIndex=1;else x.style.zIndex=""});const[a,b]=$$(".turn button");a.onclick=()=>{n=(n+q.length-1)%q.length;d()};b.onclick=()=>{n=(n+1)%q.length;d()};d()}
}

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

/* Finder sentence */
if ($("#f-done")) {
  const done = ["O/L", "A/L", "a diploma", "a bachelor's degree", "a master's degree"];
  const a = $("#f-done"), b = $("#f-subject"), out = $("#answer");
  done.forEach((d, i) => a.add(new Option(d, i)));
  COURSES.forEach((c, i) => b.add(new Option(c.id === "it" ? "IT" : c.name.toLowerCase(), i)));
  a.value = 1;
  const draw = user => {
    const c = COURSES[b.value], l = c.levels[c.startAt[a.value]];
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
/* Courses page */
if ($("#course-list")) $("#course-list").innerHTML = COURSES.map(c => `<a class="subject" href="${c.page}" style="--c:${COLOUR[c.id]}"><h2>${c.name}</h2><p>${c.summary}</p><b>${c.levels[0].short} to ${c.levels.at(-1).short}</b>${object(c.id, "(max-width:960px) 80vw, 30vw")}</a>`).join("");

/* Single course page */
if ($("#course")) {
  const c = COURSES.find(x => x.page === page);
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
  box.innerHTML = COURSES.map(c => `<a href="${waLink(`Hello, I would like to study ${c.id === "it" ? "IT" : c.name.toLowerCase()} in ${place}. What are my options?`)}" target="_blank" rel="noopener" style="--c:${COLOUR[c.id]}">${c.name}${object(c.id, "(max-width:960px) 40vw, 20vw")}</a>`).join("");
}
if ($("#others")) $("#others").innerHTML = COUNTRIES.filter(c => c.page !== page).map(land).join("");
