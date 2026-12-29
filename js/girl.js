/* The 3D student counsellor. She stands in her place at the lower edge of the page. Pressed, she follows the pointer (on phones she comes to the empty
   spots that are pressed), pressed again she goes back. Her bubble has a button for the chat. The page is ready before she is loaded. She is drawn on one small canvas that moves with her.
   Model: "Rain Rig" (CC BY) Blender Foundation | studio.blender.org */
(() => {
  const root = document.documentElement, calm = root.classList.contains("calm");
  if (root.classList.contains("look")) return;
  const get = k => { try { return sessionStorage.getItem(k); } catch { return null; } }, put = (k, v) => { try { sessionStorage.setItem(k, v); } catch {} };
  const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = t => t * t * (3 - 2 * t);

  /* ---- the player. Every pose was drawn beforehand in Blender and lies on a few large pictures; js/girl-data.js says where.
     A pose is mixed from a few pictures that lie next to each other, so she moves softly ---- */
  const player = (cv, D, big) => {
    const g = cv.getContext("2d"); if (!g) return null;
    const sheets = {}, size = big ? "l" : "s", k = D.scale[size];
    const load = n => sheets[n] ??= new Promise((ok, no) => { const im = new Image(); im.decoding = "async"; im.onload = () => { sheets[n].im = im; ok(im); }; im.onerror = no; im.src = `assets/girl/${n}-${size}.webp?v=${D.v}`; });
    let shown = "";
    /* at rest she breathes slowly: the same picture is not drawn twice */
    const draw = list => {
      const now = list.map(([n, w]) => sheets[D.frames[n]?.[0]]?.im ? n + Math.round(w * 20) : "").join(); if (now === shown) return; shown = now;
      const s = cv.width / 600; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = "lighter"; g.imageSmoothingQuality = "high";
      const all = list.reduce((t, x) => t + (sheets[D.frames[x[0]]?.[0]]?.im ? x[1] : 0), 0) || 1;
      for (const [name, w] of list) { const f = D.frames[name], im = f && sheets[f[0]]?.im; if (w < .004 || !im) continue; g.globalAlpha = w / all; const [, x, y, W, H, ox, oy] = f; g.drawImage(im, x * k, y * k, W * k, H * k, ox * s, oy * s, W * s, H * s); }
    };
    return { load, draw, again: () => { shown = ""; }, has: n => !!sheets[n]?.im };
  };

  const VIEW = [1.5, 1.95];
  const start = D => {
    /* the large pictures only for screens that can show them: they need five times the memory */
    const phone = innerWidth <= 760, big = !phone && clamp(innerHeight * .127, 86, 124) * VIEW[0] * Math.min(devicePixelRatio || 1, 2) > 600 * D.scale.s * 1.08;
    document.body.insertAdjacentHTML("beforeend", `<div class="girl" hidden><canvas aria-hidden="true"></canvas><i class="shade"></i><button class="girl-hit" aria-label="Student counsellor: press and she follows you" aria-pressed="false"></button><div class="girl-says"><span aria-live="polite"></span><button type="button" class="girl-chat">Chat</button></div><button type="button" class="girl-sound" aria-label="Voice on" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/><path class="waves" d="M15.500 9.200a4 4 0 0 1 0 5.600M18 6.500a8 8 0 0 1 0 11"/><path class="cut" d="M16 9.500l5 5M21 9.500l-5 5"/></svg></button><button class="girl-off" aria-label="Hide the student counsellor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><button class="girl-back" aria-label="Bring back the counsellor" title="Bring back the counsellor" hidden><img src="assets/girl/face.webp" alt="" width="96" height="96"></button>`);
    const box = document.querySelector(".girl"), cv = box.querySelector("canvas"), hit = box.querySelector(".girl-hit"), says = box.querySelector(".girl-says"), words = says.querySelector("span"), ask = says.querySelector("button"), E = player(cv, D, big);
    if (!E) return box.remove();
    let atHome = true, rest = 0, H, x, y, tx, ty, hiUntil = 0, last = 0, on = true, raf = 0, after = null, blink = 2, gaze = -.5, seen = -.5, half = false, talkTo = 0, speed = 0, ran = 0, restUntil = 0, lastRest = 0, px = -1, py = -1, ax = -1e4, ay = -1e4, movedAt = 0, along = false, holdUntil = 0, mood = null, kind = "", tips = 0, lastLook = 0, calmFor = 0, show = "", from0 = 0, leaveAt = 0, said = false;
    const can = n => !!D.frames[n], canWalk = can("walk_l_00") && can("walk_r_00"), ready = () => canWalk && E.has("walk_l") && E.has("walk_r"), waves = can("wave_00");
    let state = "idle", dir = "l", pos = 0, gone = 0, prev = null, fade = 0, now2 = [];
    const size = () => { H = innerWidth <= 760 ? 64 : clamp(innerHeight * .127, 86, 124); const w = H * VIEW[0], d = Math.min(devicePixelRatio || 1, 2); box.style.width = `${w}px`; box.style.height = `${H * VIEW[1] / 1}px`; cv.width = w * d; cv.height = H * VIEW[1] * d; E.again(); };
    /* H is one metre of her world on the screen: she is 1.65 of them tall. At rest she stands on the line of the first screen, or on the edge of the window */
    const sill = document.querySelector(".sill"), low = () => { const e = innerHeight - (innerWidth <= 760 ? 10 : 14), s = sill ? sill.getBoundingClientRect() : null; return s && s.top < e && s.bottom > innerHeight * .6 ? s.top + 5 : e; }, side = () => H * .42, home = () => innerWidth - side() - (innerWidth <= 760 ? 4 : 24);
    const set = size;
    const fit = () => { tx = clamp(tx, side(), innerWidth - side()); ty = clamp(ty, H * 1.7 + 84, innerHeight - 10); };
    set(); x = tx = home(); y = ty = low();
    const agent = document.querySelector("#agent");
    const go = (a, b, then) => { if (!ready()) return; atHome = false; tx = a; ty = b; after = then || null; fit(); talkTo = 0; wake(); };
    /* ---- her voice is the one built into the visitor's browser. Browsers allow sound only after the first press on the page, until then
       her words are in the bubble. Her mouth follows the letters, and the browser tells which word is being said ---- */
    const synth = window.speechSynthesis, keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
    let sound = keep("tpk-voice") !== "off", voice = null, line = null;
    const choose = () => {
      const all = (synth?.getVoices() || []).filter(v => /^en/i.test(v.lang)), like = [/(Neerja|Aria|Jenny|Sonia|Libby|Ava|Emma).*(Natural|Online)/i, /Google UK English Female/i, /Samantha|Karen|Moira|Tessa|Veena/i, /Google US English/i, /female/i, /Zira|Hazel|Susan|Heera|Catherine/i];
      for (const r of like) { voice = all.find(v => r.test(v.name)); if (voice) return; } voice = all[0] || null;
    };
    if (synth) { choose(); synth.addEventListener?.("voiceschanged", choose); addEventListener("pagehide", () => synth.cancel()); }
    const MOUTH = { a: "A", e: "E", i: "I", y: "I", o: "O", u: "U", w: "U", q: "U", m: "M", b: "M", p: "M", f: "F", v: "F", l: "L", t: "L", d: "L", n: "L", s: "I", z: "I", c: "E", g: "E", k: "E", j: "U", r: "U", x: "I" };
    /* letters to mouth shapes, each with its place in the text. A pause closes the mouth */
    const shapes = text => { const out = []; let last = ""; for (let i = 0; i < text.length; i++) { const c = text[i].toLowerCase(), m = MOUTH[c] || (/[.,!?]/.test(c) ? "M" : ""); if (m && m !== last) { out.push([i, m]); last = m; } } out.push([text.length, "M"]); return out; };
    const quiet = () => { line = speak.id = null; synth?.cancel(); };
    /* in short pieces: some browsers stop a long text halfway */
    const speak = text => {
      const plain = text.replace(/[^\p{L}\p{N}\s.,!?'+-]/gu, " ").replace(/\s+/g, " ").trim(); if (!plain) return;
      synth?.cancel();
      const parts = (plain.match(/[^.!?]+[.!?]*/g) || [plain]).slice(0, 5).reduce((all, s) => { const n = all.length - 1; if (n >= 0 && all[n].length + s.length < 120) all[n] += s; else all.push(s); return all; }, []), aloud = synth && sound && voice && navigator.userActivation?.hasBeenActive !== false;
      const next = () => {
        const part = parts.shift()?.trim(); if (!part) return;
        const me = line = { shapes: shapes(part), at: 0, pace: 15, end: part.length, go: !aloud, next: aloud ? null : next };
        if (!aloud) return;
        const u = new SpeechSynthesisUtterance(part), done = () => { if (line === me || !line) { line = null; next(); } }; let over = false;
        u.voice = voice; u.lang = voice.lang; u.pitch = 1.12; u.rate = 1.02; speak.u = u; speak.id = me;
        u.onstart = () => { me.go = true; }; u.onboundary = e => { me.go = true; me.at = e.charIndex; };
        u.onend = () => { if (!over && speak.id === me) { over = true; done(); } }; u.onerror = () => { if (line === me) line = null; };
        setTimeout(() => { me.go = true; }, 900);
        synth.speak(u); wake();
      };
      next();
    };
    const buttons = [box.querySelector(".girl-sound")];
    const top = agent?.querySelector("header .shut"); if (top && synth) { const b = buttons[0].cloneNode(true); b.className = "girl-sound in-chat"; top.before(b); buttons.push(b); }
    const mark = () => buttons.forEach(b => { b.hidden = !synth; b.setAttribute("aria-pressed", sound); b.setAttribute("aria-label", sound ? "Turn her voice off" : "Turn her voice on"); b.title = sound ? "Voice on" : "Voice off"; });
    /* it answers when the finger or mouse goes down, because she may be walking and the button goes with her */
    const flip = () => { sound = !sound; keep("tpk-voice", sound ? "on" : "off"); mark(); if (sound) talk("Now you can hear me!"); else synth?.cancel(); };
    buttons.forEach(b => { b.onpointerdown = e => { if (!e.button) flip(); }; b.onclick = e => { if (!e.detail) flip(); }; }); mark();

    /* ---- her face while she stands: talking, happy, curious or listening. Every shape flows into the next */
    const feel = (name, ms) => { mood = { name, until: performance.now() + ms }; wake(); };
    /* how far her head is turned in a face. She turns her head there first, so that two faces never lie over each other */
    const YAW = { face_curiousl: -.73, face_curiousr: .73 }; let flow = {}, turnTo = null;
    const expression = (dt, now) => {
      if (mood && now > mood.until) mood = null;
      let want = "";
      if (line?.go) { line.at += dt * line.pace; let i = 0; while (i < line.shapes.length - 1 && line.shapes[i + 1][0] <= line.at) i++; want = `talk_${line.shapes[i][1]}`; if (line.at > line.end + 3) { const n = line.next; line = null; n?.(); } }
      if (!want && mood) want = `face_${mood.name}`;
      const had = Object.keys(flow)[0], from = had ? YAW[had] || 0 : null; turnTo = null;
      if (!want) { if (had) seen = from; flow = {}; return null; }
      const to = YAW[want] || 0;
      if (had && from !== to) { seen = from; flow = {}; }
      if (!Object.keys(flow).length && Math.abs(seen - to) > .05) { turnTo = to; return null; }
      if (blink < 0 && can(want + "b")) want += "b";
      flow[want] ??= 0; const quick = Math.min(1, dt * (want.startsWith("talk") || want.endsWith("b") ? 20 : 9)); let sum = 0;
      if (!Object.values(flow).some(v => v > .01)) flow[want] = 1;
      for (const k in flow) { flow[k] += ((k === want ? 1 : 0) - flow[k]) * quick; if (flow[k] < .01 && k !== want) delete flow[k]; else sum += flow[k] ** 4; }
      /* mostly one picture at a time, so that the face stays clear */
      return Object.entries(flow).map(([k, v]) => [k, v ** 4 / sum]);
    };
    /* the bubble over her head. With `button` it also offers the chat, and stays a little longer */
    const talk = (say, button, aloud) => { words.textContent = say; says.classList.toggle("offers", !!button);
      /* beside her where there is room, or else over her head */
      const wide = H * VIEW[0], l = x - wide / 2, b = says.offsetWidth, over = show === "in" || l + wide * .64 + b > innerWidth - 8 && l + wide * .34 - b < 8;
      says.classList.toggle("mid", over); says.classList.toggle("left", !over && l + wide * .64 + b > innerWidth - 8); says.style.setProperty("--to", over ? `${clamp(x, b / 2 + 8, innerWidth - b / 2 - 8) - x}px` : "0px"); says.classList.add("on"); clearTimeout(talk.t); talk.t = setTimeout(() => says.classList.remove("on"), (button ? 4200 : 1800) + say.length * 55); speak(aloud || say); wake(); };
    /* the name of a university the visitor points at or opens. `SOUND`: how the voice says the names it would get wrong */
    const SOUND = [["ETH", "E T H"], ["KTH", "K T H"], ["KAIST", "Kyst"], ["McGill", "Muh Gill"], ["Politecnico di Milano", "Polly teck nico dee Milahno"], ["Aalto", "Ahlto"], ["Otago", "Oh tahgo"], ["Adichunchanagiri", "Aadi chunchana giri"], ["Acharya", "Aachaarya"], ["Bengaluru", "Bengalooroo"], ["Illinois", "Illinoy"], ["Sorbonne", "Sorbon"]];
    let met = "", metAt = 0;
    const meet = (name, from) => {
      const now = performance.now(); if (!on || box.hidden || show || tired() || agent && !agent.hidden || name === met && now - metAt < 9000) return; met = name; metAt = lastLook = now;
      const text = `This is ${name.replace(/^The /, "the ").replace(/^(?=University of|Technical University|Massachusetts)/, "the ")}.`;
      hiUntil = 0; talk(text, false, SOUND.reduce((t, [a, b]) => t.replace(a, b), text)); mood = from === undefined || Math.abs(from - x) < H ? { name: "happy", until: now + 3000 } : { name: from > x ? "curiousr" : "curiousl", until: now + 3600 }; rest = 0;
    };
    /* what a part of the page is about, while the mouse rests on it. `hush`: the mouse has moved on */
    let telling = false;
    const tell = text => { if (!on || box.hidden || show || agent && !agent.hidden || performance.now() < hiUntil) return false; talk(text, false, text.replace(/A\/L/g, "A level").replace(/100%/g, "100 percent").replace(/IELTS/g, "I E L T S").replace(/\bUSD\s(\d[\d,]*\d)/g, "$1 dollars").replace(/\b(TPK|PMP|OTHM|UGC|MBA|MBBS|NVQ|PMO)\b/g, x => [...x].join(" ")).replace(/&/g, "and").replace(/ \/ /g, " or ").replace(/\bB\.E\./g, "B E").replace(/\bM\.Tech\./g, "M Tech").replace(/\b([BM])\.(Sc|Com|Ed|Arch|Tech|Pharm)\b\.?/g, "$1 $2").replace(/(\d)\+/g, "$1 plus").replace(/Adichunchanagiri/g, "Aadi chunchana giri").replace(/Acharya/g, "Aachaarya").replace(/Ph\.D\./g, "P H D").replace(/Dilushani/g, "Dee loo shaanee")); telling = words.textContent; feel("happy", 2600); lastLook = performance.now(); rest = 0; return true; };
    const hush = () => { if (!telling || words.textContent !== telling) return; telling = false; quiet(); clearTimeout(talk.t); talk.t = setTimeout(() => says.classList.remove("on"), 250); };
    const greet = (then, say = "Hii!", ms = say.length > 9 ? 1500 : 1700) => { hiUntil = performance.now() + ms; talk(say); feel("happy", say.length > 9 ? 4200 : 3000); after = null; if (then) setTimeout(then, 1150); wake(); };
    const chat = () => { const a = document.querySelector("#agent"); if (a && a.hidden) document.querySelector(".wa")?.click(); };

    /* ---- what she does: idle, start (turning into the walk), walk, stop (turning back), up, wave, down */
    /* every move ends with her face to the front, and from there she looks at the mouse again */
    const enter = s => { prev = now2; fade = 1; state = s; pos = 0; if (s === "idle") seen = 0; };
    const canTire = can("tired_s0") && can("tired_w0"), cycle = (s, d) => (s === "run" ? D.run : D.walk)[d], tired = () => performance.now() < restUntil;
    let wiped = false;
    const N = D.start, tick = now => {
      raf = 0; if (!on || document.hidden) return;
      if ((phone || state === "idle") && (half = !half)) { raf = requestAnimationFrame(tick); return; }
      const dt = Math.min(.06, (now - last) / 1000 || .016), t = now / 1000; last = now;
      const resting = /^(slump|pant|lift|wipe|lower|perk)$/.test(state), dx = tx - x, dy = ty - y, far = Math.hypot(dx, dy), going = far > 2 && !calm && ready() && !resting, hello = now < hiUntil;
      if (calm || !ready()) { x = tx; y = ty; }
      const need = !going ? dir : Math.abs(dx) > Math.abs(dy) * .45 || !E.has("walk_f") || !E.has("walk_b") ? dx > 0 ? "r" : "l" : dy > 0 ? "f" : "b", w = D.walk[dir];
      if (state === "idle") { if (going && now > holdUntil) { dir = need; enter("start"); } else if (hello && waves) enter("up"); else if (after) { const a = after; after = null; a(); } }
      else if (state === "start") { pos += dt * 24; if (pos >= N) { enter("walk"); fade = .6; gone = 0; } }
      else if (state === "walk" || state === "run") {
        /* near things she walks to, far ones she runs to. The steps keep their place in the round when one turns into the other */
        const runs = E.has("run_l") && E.has("run_r") && (dir === "r" || dir === "l") && !tired(), way = far / H, fast = show === "in" ? E.has("run_r") && dir === "r" && way > 1 && (x - from0) / H > (phone ? .9 : 1.7) : show !== "out" && runs && (state === "run" ? way > 1.1 : way > 2.2), next = !going ? "stop" : fast ? "run" : "walk";
        if (!going) enter("stop");
        else if (next !== state || need !== dir) { const a = cycle(state, dir), b = cycle(next, need); gone = gone / a.travel[a.n] % 1 * b.travel[b.n]; prev = now2; fade = 1; state = next; dir = need; }
      }
      else if (state === "stop") { pos += dt * 22; if (going) { dir = need; enter("start"); } else if (pos >= N) enter("idle"); }
      else if (state === "up") { pos += dt * 26; if (pos >= D.up) { enter("wave"); fade = .4; } }
      else if (state === "wave") { pos += dt * D.wave * 1.4; if (!hello || going) { enter("down"); } }
      /* tired: she sinks down, breathes, wipes her forehead, breathes, and is fit again */
      else if (state === "slump") { pos += dt * 9; if (pos >= 5) enter("pant"); }
      else if (state === "pant") { pos += dt * 5.6; if (pos > 14 && !wiped) { wiped = true; enter("lift"); } else if (wiped && !tired()) enter("perk"); }
      else if (state === "lift") { pos += dt * 11; if (pos >= 5) enter("wipe"); }
      else if (state === "wipe") { pos += dt * 5; if (pos >= 16) enter("lower"); }
      else if (state === "lower") { pos += dt * 11; if (pos >= 5) enter("pant"); }
      else if (state === "perk") { pos += dt * 9; if (pos >= 5) { enter("idle"); wiped = false; restUntil = 0; feel("happy", 1500); talk(pick(FIT)); if (along && !phone) setTimeout(() => { if (along) near(); }, 1900); } }
      else if (state === "down") { pos += dt * 26; if (pos >= D.up) enter("idle"); }
      if (going && (state === "walk" || state === "start" || state === "run")) {
        const top = H * (state === "run" ? clamp(far / H * .75, 2.5, 3.5) : state === "start" ? .7 : clamp(far / H * .6, 1.05, E.has("run_l") ? 1.5 : 2.1)), slow = clamp(far / (H * (state === "run" ? .9 : .3)), .4, 1);
        speed += (top * slow - speed) * Math.min(1, dt * (state === "run" ? 5 : 9));
        const s = Math.min(far, speed * dt), c = cycle(state === "run" ? "run" : "walk", dir), turn = Math.abs(Math.sin(c.turn));
        x += dx / far * s; y += dy / far * s; if (state !== "start") gone += s / H / (dir === "r" || dir === "l" ? turn : 1);
        if (state === "run") ran += s / H;
        /* after a lot of running she needs a break. She slows down a few steps further on */
        if (state === "run" && ran > 24 && canTire && E.has("tired") && now - lastRest > 45000) { ran = 0; lastRest = now; restUntil = now + 9500; tx = clamp(x + dx / far * H * .9, side(), innerWidth - side()); ty = y + (ty - y) * .1; after = () => { enter("slump"); restUntil = performance.now() + 7600; talk(pick(PHEW), true); }; }
      } else speed *= .8;
      blink -= dt; if (blink < -.17) blink = 1.8 + Math.random() * 3.6;
      seen += ((state !== "idle" ? 0 : turnTo ?? Math.round(gaze * 4) / 4) - seen) * Math.min(1, dt * (turnTo !== null ? 13 : 5));
      const face = state === "idle" && E.has("face") ? expression(dt, now) : null, is = face ? "face" : state;
      if (is !== kind && kind && state === "idle") { prev = now2; fade = 1; } kind = is;
      if (face) now2 = face;
      else if (state === "idle") {
        /* nine turns of the head, four moments of a breath, and the eyelids */
        const a = clamp(seen, -1, 1) * 4 + 4, near9 = Math.round(a), i = Math.min(7, Math.floor(a)), p = t / 3.6 % 1 * 4, m = Math.floor(p), f = smooth(p - m);
        /* one of the nine turns: with breath and eyelids. On the way to the next one a picture from between them, quickly blended */
        const still = (yaw, k) => { const lid = blink < 0 && can(`blink_${yaw}_1`) ? Math.sin(clamp(-blink / .17, 0, 1) * Math.PI) : 0, open = 1 - Math.min(1, lid * 2), shut = Math.max(0, lid * 2 - 1); return [[`idle_${yaw}_${m}`, k * (1 - f) * open], [`idle_${yaw}_${(m + 1) % 4}`, k * f * open], [`blink_${yaw}_0`, k * (1 - open - shut)], [`blink_${yaw}_1`, k * shut]]; };
        const quick = v => smooth(clamp((v - .3) / .4, 0, 1));
        if (E.has("turn")) { const d = Math.abs(a - near9) * 2, k = quick(d); now2 = [...still(near9, 1 - k), [`turn_${i}`, k]]; }
        else { const k = quick(a - i); now2 = [...still(i, 1 - k), ...still(i + 1, k)]; }
      } else if (state === "walk" || state === "run") {
        const c = cycle(state, dir), all = c.travel[c.n], d = gone % all; let i = 0; while (i < c.n - 1 && c.travel[i + 1] <= d) i++;
        now2 = [[`${state}_${dir}_${String(i).padStart(2, "0")}`, 1]];
      } else if (state === "wave") { const i = Math.floor(pos) % D.wave, u = pos % 1; now2 = [[`wave_${String(i).padStart(2, "0")}`, 1 - u], [`wave_${String((i + 1) % D.wave).padStart(2, "0")}`, u]]; }
      else if (resting) {
        const i = Math.floor(pos), u = smooth(pos % 1), five = clamp(i, 0, 4);
        if (state === "pant") now2 = [[`tired_b${i % 8}`, 1 - u], [`tired_b${(i + 1) % 8}`, u]];
        else if (state === "wipe") { const w = q => 4 - Math.abs(q % 8 - 4); now2 = [[`tired_w${w(i)}`, 1 - u], [`tired_w${w(i + 1)}`, u]]; }
        else now2 = [[{ slump: `tired_s${five}`, perk: `tired_s${4 - five}`, lift: `tired_r${five}`, lower: `tired_r${4 - five}` }[state], 1]];
      }
      else { const n = state === "up" || state === "down" ? D.up : N, back = state === "stop" || state === "down", i = clamp(Math.floor(pos), 0, n - 1), q = back ? n - 1 - i : i; now2 = [[n === D.up && (state === "up" || state === "down") ? `up_${q}` : `start_${dir}_${q}`, 1]]; }
      let list = now2;
      if (fade > 0 && prev) { fade -= dt * 11; const k = smooth(clamp(fade, 0, 1)); if (k > 0) list = [...now2.map(([n, w]) => [n, w * (1 - k)]), ...prev.map(([n, w]) => [n, w * k])]; else prev = null; }
      E.draw(list);
      box.style.transform = `translate(${(x - H * VIEW[0] / 2).toFixed(1)}px, ${(y - H * (VIEW[1] - .1)).toFixed(1)}px)`;
      box.classList.toggle("goes", going);
      raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && on) raf = requestAnimationFrame(tick); };

    /* she never stands in the way: over text, pictures and buttons she walks back to her place after a while. She and her voice button are always fully visible */
    const solid = el => el && el.closest("a, button, input, select, textarea, label, summary, h1, h2, h3, p, li, img, canvas:not(.ribbon), video, dialog, .panel, .agent, .field, form");
    const under = (a, b) => document.elementsFromPoint(a, b).find(e => !e.closest(".girl, .halo, .tassel"));
    const clear = () => { if (box.hidden) return; if (show === "in") { ty = low(); if (Math.abs(ty - y) > 60) y = ty; return; } if (atHome && !document.hidden) { tx = home(); ty = low(); if (Math.abs(ty - y) > 60) y = ty; } let k = 0; for (const [a, b] of [[0, .2], [0, .8], [0, 1.35], [-.18, .5], [.18, .5], [-.16, 1.1], [.16, 1.1]]) if (solid(under(x + a * H, y - b * H))) k++; 
      /* after a while, or sooner when she is over something, she walks back to her place */
      if (atHome || Math.hypot(tx - x, ty - y) > 3 || agent && !agent.hidden || performance.now() < hiUntil) rest = 0; else if (along) { if (k > 1 && ++rest > 6 && !phone) { rest = 0; ax = -1e4; near(); } } else if ((rest += k > 2 ? 4 : 1) > 40) { go(home(), low()); atHome = true; } };
    setInterval(clear, 350);

    /* When she has been asked to come along, she follows the pointer. She picks the emptiest place beside it, so that she does not stand on words or
       buttons, and leaves small movements alone. While the visitor types, chats, uses the menu or reads a window she stays where she is */
    const busy = () => agent && !agent.hidden || root.classList.contains("spread") || document.querySelector("dialog[open]") || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || String(getSelection()) || performance.now() < Math.max(hiUntil, holdUntil) || tired();
    const covered = (a, b) => { let k = 0; for (const [u, v] of [[0, .15], [0, .8], [0, 1.4], [-.2, .5], [.2, .5], [-.2, 1.1], [.2, 1.1]]) if (solid(under(a + u * H, b - v * H))) k++; return k; };
    const beside = (a, b) => {
      const from = x < a ? -1 : 1; let best = null, least = 1e9;
      for (const s of [from, -from]) for (const d of [.75, 1.3, 2]) for (const v of [.75, .2, 1.4]) {
        const u = a + s * d * H, w = b + v * H; if (u < side() || u > innerWidth - side() || w > innerHeight - 8 || w < H * 1.75 + 70) continue;
        const cost = covered(u, w) * 3 + d + Math.abs(v - .75) * .6 + (s === from ? 0 : .8); if (cost < least) { least = cost; best = [u, w]; }
      }
      const w = low(), u = clamp(a + from * H * .8, side(), innerWidth - side()), floor = covered(u, w) * 3 + 2.5 + Math.abs(w - b) / H * .5;
      return !best || floor < least ? [u, w] : best;
    };
    const follow = () => {
      if (!along || !on || box.hidden || phone || px < 0 || busy() || Math.hypot(px - ax, py - ay) < H * .8 || Math.hypot(px - x, py - (y - H * .8)) < H * .75) return;
      if (performance.now() - movedAt < 700) near();
    };
    const near = () => {
      if (busy() || px < 0) return;
      ax = px; ay = py; const [u, w] = beside(px, py); atHome = false; tx = u; ty = w; after = null; rest = 0; fit(); wake();
    };
    setInterval(follow, 160);
    /* with a finger there is no pointer to follow: she comes to where an empty spot is pressed */
    addEventListener("click", e => {
      if (!along || box.hidden || e.defaultPrevented || e.pointerType === "mouse" || !e.isTrusted && !window.girlTest || e.target.closest(".girl, .agent, dialog, .veil, .dock, header, .cloud") || root.classList.contains("spread") || String(getSelection()) || solid(e.target) || e.target.closest("[role], [tabindex], details, .marks, .deck")) return;
      /* a little lower when that keeps her off the words */
      const u = clamp(e.clientX, side(), innerWidth - side()), spot = [.1, .5, .9, 1.3].map(v => Math.min(low(), e.clientY + v * H)).map((w, i) => [w, covered(u, w) + i * .4]).sort((a, b) => a[1] - b[1])[0];
      go(u, spot[0]);
    });
    hit.onclick = e => {
      /* a link under her keeps its press */
      const below = under(e.clientX, e.clientY)?.closest("a, button, input, select, textarea, summary, label");
      if (e.detail && below) { below.focus({ preventScroll: true }); below.click(); return; }
      along ? stay() : come();
    };
    const pick = list => list[(pick[list[0]] = (pick[list[0]] ?? -1) + 1) % list.length];
    const COMING = phone ? ["Okay! Tap where I should go.", "I'm ready. Tap a free spot!"] : ["Okay, I'm coming!", "Let's go! I'm right behind you.", "Lead the way!"], WAIT = ["I'll wait here.", "Okay, back to my place.", "Call me when you need me."];
    const PHEW = ["Phew, I'm tired! Give me a second.", "Wow, you are fast! Let me catch my breath.", "Phew! That was a long run."], FIT = ["Okay, I'm ready again!", "Much better. Let's go!"];
    /* short lines that help on the page she is on. She says them while she follows and the visitor pauses, two at most on a page */
    const file = location.pathname.split("/").pop().replace(".html", "") || "index", TIPS = { index: ["Open Study Abroad to find your course.", "Want to study abroad? Ask me about a country.", "Our service is 100% free for you."], "global-medical-education": ["Pick a country, and ask us about medicine there.", "Human or veterinary? We help with both."], ielts: ["Choose four weeks, or six Saturdays.", "Book a demo and see how it works."], "study-abroad": ["Pick a country to see where you can study.", "Find a course shows you all our courses."], "tpk-academy": ["Pick a category to open its courses."], "tpk-courses": ["Open a course to read all about it.", "Need help choosing? Ask me in the chat."], staff: ["Our counsellors are happy to help you.", "Press a position to see who it is."], apply: ["Take your time. Ask me if you need help."], contact: ["You can message us on WhatsApp for more info."], about: ["Here you can read about our academy."] }[file] || (file.startsWith("study-in") || file === "country" ? ["Here you see the universities and their courses.", "Ask me about this country in the chat."] : []);
    setInterval(() => {
      if (!on || box.hidden || document.hidden || state !== "idle" || line || mood || !ready() || agent && !agent.hidden) { calmFor = 0; return; }
      calmFor++; const now = performance.now();
      if (along && calmFor === 7 && tips < TIPS.length) { talk(TIPS[tips++], true); feel("happy", 2600); }
      /* the pointer comes close: a curious look */
      else if (px >= 0 && now - movedAt < 900 && now - lastLook > 9000 && now > hiUntil) { const d = px - x; if (Math.abs(d) < H * 3.4 && Math.abs(py - (y - H)) < H * 2) { lastLook = now; feel(d > 0 ? "curiousr" : "curiousl", 1700); } }
    }, 900);
    /* while the visitor types in the chat she listens */
    agent?.addEventListener("input", () => { if (state === "idle") { quiet(); feel("listen", 2200); } });
    const mode = v => { along = v; hit.setAttribute("aria-pressed", v); box.classList.toggle("along", v); };
    const come = () => { if (tired()) return void talk("Just a second, please!", true); mode(true); hiUntil = 0; holdUntil = performance.now() + 1100; feel("happy", 1800); after = null; rest = 0; talk(pick(COMING), true); };
    const stay = () => { if (tired()) return void talk("Just a second, please!", true); mode(false); holdUntil = performance.now() + 1000; feel("happy", 1500); talk(pick(WAIT), true); if (ready()) { go(home(), low()); atHome = true; } };
    ask.onclick = () => { says.classList.remove("on"); chat(); };
    const back = document.querySelector(".girl-back"), hide = () => { settle(); quiet(); box.hidden = true; back.hidden = false; on = false; };
    box.querySelector(".girl-off").onclick = () => { hide(); put("tpk-girl", "off"); };
    back.onclick = () => { back.hidden = true; box.hidden = false; on = true; put("tpk-girl", "met"); atHome = false; y = ty = low(); x = innerWidth + H * .5; tx = home(); last = performance.now(); after = () => { atHome = true; greet(); }; wake(); };
    addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; gaze = clamp((e.clientX - x) / innerWidth * 1.8, -1, 1); px = e.clientX; py = e.clientY; movedAt = performance.now(); }, { passive: true });
    addEventListener("resize", () => { mode(false); if (show) { settle(); after = null; } const r = innerWidth ? x / innerWidth : 1; set(); atHome = true; x = tx = home(); y = ty = low(); });
    /* when the chat is open she stands beside it */
    if (agent) new MutationObserver(() => { mode(false); settle(); if (!ready()) return void box.classList.toggle("away", !agent.hidden); if (agent.hidden) { quiet(); go(home(), low()); atHome = true; } else if (innerWidth <= 760) { box.classList.add("away"); return; } else go(agent.offsetLeft - H * .5, low()); box.classList.remove("away"); }).observe(agent, { attributes: true, attributeFilter: ["hidden"] });
    document.addEventListener("visibilitychange", () => { last = performance.now(); wake(); });
    /* on every opening and refresh she walks in from the left, runs, stops in the middle, waves and says hello. Then she walks on to her place at the
       right. Presses go through her all the time. When the visitor scrolls or presses something she runs to her place at once. On the next pages she is simply there */
    const settle = () => { clearTimeout(leaveAt); show = ""; box.classList.remove("show"); };
    const invite = () => setTimeout(() => { if (!along && !show && !box.hidden && agent?.hidden !== false && state === "idle") talk(phone ? "Tap me and I'll come with you." : "Click me and I'll follow you."); }, said ? 500 : 5600);
    const leave = rush => {
      if (show !== "in") { if (rush && show === "out") show = "rush"; return; }
      clearTimeout(leaveAt); show = rush ? "rush" : "out"; if (rush) { hiUntil = 0; mood = null; quiet(); says.classList.remove("on"); }
      go(home(), low()); atHome = true; after = () => { settle(); invite(); if (!said) { greet(null, HELLO); said = true; } };
    };
    const enterShow = () => {
      show = "in"; box.classList.add("show"); atHome = false; from0 = x = -H * .6; tx = innerWidth / 2; const y0 = scrollY;
      after = () => { said = true; greet(null, HELLO, 2500); leaveAt = setTimeout(leave, 4300); };
      const go1 = () => leave(true), scrolled = () => { if (Math.abs(scrollY - y0) > 40) leave(true); };
      ["wheel", "touchmove"].forEach(n => addEventListener(n, go1, { passive: true })); addEventListener("scroll", scrolled, { passive: true });
      addEventListener("keydown", e => { if (!/^(Shift|Control|Alt|Meta)$/.test(e.key)) leave(true); });
      addEventListener("pointerdown", e => {
        if (e.target.closest?.(".girl-sound")) return;
        /* a press on herself, with nothing to press behind her, means: come along */
        if (show && Math.abs(e.clientX - x) < H * .35 && e.clientY < y && e.clientY > y - H * 1.75 && !solid(under(e.clientX, e.clientY)) && state === "idle") { settle(); said = true; atHome = false; come(); } else leave(true);
      }, true);
    };
    const fresh = root.classList.contains("loaded");
    const HELLO = "Hello! Welcome to TPK Academy!";
    const sheets = [...new Set(Object.values(D.frames).map(f => f[0]))], first = ["idle", "wave"], later = sheets.filter(n => !first.includes(n) && n !== "walk_l" && n !== "walk_r");
    /* standing and waving first. The walk may take a little longer on a slow line, then she is simply there */
    Promise.all(first.map(E.load)).then(() => Promise.race([Promise.all(["walk_r", "walk_l", ...(fresh && !calm ? ["run_r"] : [])].map(E.load)), new Promise(ok => setTimeout(ok, 3500))])).then(() => new Promise(ok => { const wait = () => document.querySelector(".loader") ? setTimeout(wait, 60) : ok(); wait(); })).then(() => {
      set(); y = ty = low(); tx = home();
      if (get("tpk-girl") === "off") hide(); else box.hidden = false;
      if (!fresh || calm || box.hidden) x = tx; else if (ready()) enterShow(); else { x = tx; box.classList.add("pops"); after = () => { greet(null, HELLO); invite(); }; }
      last = performance.now(); wake(); window.girl = { go, greet, come, stay, talk, meet, tell, hush, feel, say: text => { feel("happy", 1500); speak(text); }, tire: () => { ran = 99; lastRest = -1e9; }, line: () => line, box, at: () => [x, y, H], state: () => state };
      setTimeout(async () => { for (const n of ["face", "run_l", "run_r", ...later]) if (sheets.includes(n)) await E.load(n).catch(() => {}); }, calm ? 4000 : 600);
    }, () => box.remove());
  };

  /* hidden, she stays away on the next pages of this visit, with a small button to call her. A refresh or a new visit brings her back */
  if (get("tpk-girl") === "off" && performance.getEntriesByType("navigation")[0]?.type === "reload") put("tpk-girl", "met");
  const load = () => { const s = document.createElement("script"); s.src = "js/girl-data.js?v=" + (document.querySelector('script[src*="girl.js"]')?.src.split("v=")[1] || 1); s.onload = () => start(window.GIRL); document.body.append(s); };
  const soon = () => setTimeout(load, 60);
  if (document.readyState === "complete") soon(); else addEventListener("load", soon);
})();
