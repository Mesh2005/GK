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
    const draw = list => {
      const s = cv.width / 600; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = "lighter"; g.imageSmoothingQuality = "high";
      const all = list.reduce((t, x) => t + (sheets[D.frames[x[0]]?.[0]]?.im ? x[1] : 0), 0) || 1;
      for (const [name, w] of list) { const f = D.frames[name], im = f && sheets[f[0]]?.im; if (w < .004 || !im) continue; g.globalAlpha = w / all; const [, x, y, W, H, ox, oy] = f; g.drawImage(im, x * k, y * k, W * k, H * k, ox * s, oy * s, W * s, H * s); }
    };
    return { load, draw, has: n => !!sheets[n]?.im };
  };

  const VIEW = [1.5, 1.95];
  const start = D => {
    const phone = innerWidth <= 760, big = !phone;
    document.body.insertAdjacentHTML("beforeend", `<div class="girl" hidden><canvas aria-hidden="true"></canvas><i class="shade"></i><button class="girl-hit" aria-label="Student counsellor: press and she follows you" aria-pressed="false"></button><div class="girl-says"><span aria-live="polite"></span><button type="button" class="girl-chat">Chat</button></div><button class="girl-off" aria-label="Hide the student counsellor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><button class="girl-back" aria-label="Bring back the counsellor" title="Bring back the counsellor" hidden><img src="assets/girl/face.webp" alt="" width="96" height="96"></button>`);
    const box = document.querySelector(".girl"), cv = box.querySelector("canvas"), hit = box.querySelector(".girl-hit"), says = box.querySelector(".girl-says"), words = says.querySelector("span"), ask = says.querySelector("button"), E = player(cv, D, big);
    if (!E) return box.remove();
    let atHome = true, rest = 0, H, x, y, tx, ty, hiUntil = 0, last = 0, on = true, raf = 0, after = null, blink = 2, gaze = -.5, seen = -.5, half = false, talkTo = 0, speed = 0, ran = 0, restUntil = 0, lastRest = 0, px = -1, py = -1, ax = -1e4, ay = -1e4, movedAt = 0, along = false;
    const can = n => !!D.frames[n], canWalk = can("walk_l_00") && can("walk_r_00"), ready = () => canWalk && E.has("walk_l") && E.has("walk_r"), waves = can("wave_00");
    let state = "idle", dir = "l", pos = 0, gone = 0, prev = null, fade = 0, now2 = [];
    const size = () => { H = innerWidth <= 760 ? 92 : clamp(innerHeight * .19, 125, 185); const w = H * VIEW[0], d = Math.min(devicePixelRatio || 1, innerWidth <= 760 ? 1.5 : 2); box.style.width = `${w}px`; box.style.height = `${H * VIEW[1] / 1}px`; cv.width = w * d; cv.height = H * VIEW[1] * d; };
    /* H is one metre of her world on the screen: she is 1.65 of them tall. At rest she stands on the line of the first screen, or on the edge of the window */
    const sill = document.querySelector(".sill"), low = () => { const e = innerHeight - (innerWidth <= 760 ? 10 : 14), s = sill ? sill.getBoundingClientRect() : null; return s && s.top < e && s.bottom > innerHeight * .6 ? s.top + 5 : e; }, side = () => H * .42, home = () => innerWidth - side() - (innerWidth <= 760 ? 4 : 24);
    const set = size;
    const fit = () => { tx = clamp(tx, side(), innerWidth - side()); ty = clamp(ty, H * 1.7 + 84, innerHeight - 10); };
    set(); x = tx = home(); y = ty = low();
    const agent = document.querySelector("#agent");
    const go = (a, b, then) => { if (!ready()) return; atHome = false; tx = a; ty = b; after = then || null; fit(); talkTo = 0; wake(); };
    /* the bubble over her head. With `button` it also offers the chat, and stays a little longer */
    const talk = (line, button) => { words.textContent = line; says.classList.toggle("left", x > innerWidth - H * 1.9); says.classList.toggle("offers", !!button); says.classList.add("on"); clearTimeout(talk.t); talk.t = setTimeout(() => says.classList.remove("on"), (button ? 4200 : 1800) + line.length * 55); wake(); };
    const greet = (then, line = "Hii!") => { hiUntil = performance.now() + (line.length > 9 ? 3000 : 2000); talk(line); after = null; if (then) setTimeout(then, 1150); wake(); };
    const chat = () => { const a = document.querySelector("#agent"); if (a && a.hidden) document.querySelector(".wa")?.click(); };

    /* ---- what she does: idle, start (turning into the walk), walk, stop (turning back), up, wave, down */
    /* every move ends with her face to the front, and from there she looks at the mouse again */
    const enter = s => { prev = now2; fade = 1; state = s; pos = 0; if (s === "idle") seen = 0; };
    const canRun = can("run_l_00") && can("run_r_00"), cycle = (s, d) => (s === "run" ? D.run : D.walk)[d], tired = () => performance.now() < restUntil;
    const N = D.start, tick = now => {
      raf = 0; if (!on || document.hidden) return;
      if ((phone || state === "idle") && (half = !half)) { raf = requestAnimationFrame(tick); return; }
      const dt = Math.min(.06, (now - last) / 1000 || .016), t = now / 1000; last = now;
      const dx = tx - x, dy = ty - y, far = Math.hypot(dx, dy), going = far > 2 && !calm && ready(), hello = now < hiUntil;
      if (calm || !ready()) { x = tx; y = ty; }
      const need = !going ? dir : Math.abs(dx) > Math.abs(dy) * .45 || !E.has("walk_f") || !E.has("walk_b") ? dx > 0 ? "r" : "l" : dy > 0 ? "f" : "b", w = D.walk[dir];
      if (state === "idle") { if (going) { dir = need; enter("start"); } else if (hello && waves) enter("up"); else if (after) { const a = after; after = null; a(); } }
      else if (state === "start") { pos += dt * 24; if (pos >= N) { enter("walk"); fade = .6; gone = 0; } }
      else if (state === "walk" || state === "run") {
        /* near things she walks to, far ones she runs to. The steps keep their place in the round when one turns into the other */
        const runs = canRun && (dir === "r" || dir === "l") && !tired(), way = far / H, fast = runs && (state === "run" ? way > 1.1 : way > 3.1), next = !going ? "stop" : fast ? "run" : "walk";
        if (!going) enter("stop");
        else if (next !== state || need !== dir) { const a = cycle(state, dir), b = cycle(next, need); gone = gone / a.travel[a.n] % 1 * b.travel[b.n]; prev = now2; fade = 1; state = next; dir = need; }
      }
      else if (state === "stop") { pos += dt * 22; if (going) { dir = need; enter("start"); } else if (pos >= N) enter("idle"); }
      else if (state === "up") { pos += dt * 26; if (pos >= D.up) { enter("wave"); fade = .4; } }
      else if (state === "wave") { pos += dt * D.wave * 1.4; if (!hello || going) { enter("down"); } }
      else if (state === "down") { pos += dt * 26; if (pos >= D.up) enter("idle"); }
      if (going && (state === "walk" || state === "start" || state === "run")) {
        const top = H * (state === "run" ? clamp(far / H * .75, 2.5, 3.5) : state === "start" ? .7 : clamp(far / H * .6, 1.05, canRun ? 1.5 : 2.1)), slow = clamp(far / (H * (state === "run" ? .9 : .3)), .4, 1);
        speed += (top * slow - speed) * Math.min(1, dt * (state === "run" ? 5 : 9));
        const s = Math.min(far, speed * dt), c = cycle(state === "run" ? "run" : "walk", dir), turn = Math.abs(Math.sin(c.turn));
        x += dx / far * s; y += dy / far * s; if (state !== "start") gone += s / H / (dir === "r" || dir === "l" ? turn : 1);
        if (state === "run") ran += s / H;
      } else speed *= .8;
      blink -= dt; if (blink < -.17) blink = 1.8 + Math.random() * 3.6;
      seen += ((state === "idle" ? gaze : 0) - seen) * Math.min(1, dt * 5);
      if (state === "idle") {
        /* nine turns of the head, four moments of a breath, and the eyelids */
        const a = clamp(seen, -1, 1) * 4 + 4, i = Math.min(7, Math.floor(a)), u = a - i, p = t / 3.6 % 1 * 4, m = Math.floor(p), f = smooth(p - m), lid = blink < 0 && can(`blink_${i}_1`) && can(`blink_${i + 1}_1`) ? Math.sin(clamp(-blink / .17, 0, 1) * Math.PI) : 0;
        now2 = [];
        for (const [yaw, k] of [[i, 1 - u], [i + 1, u]]) { const open = 1 - Math.min(1, lid * 2), shut = Math.max(0, lid * 2 - 1); now2.push([`idle_${yaw}_${m}`, k * (1 - f) * open], [`idle_${yaw}_${(m + 1) % 4}`, k * f * open], [`blink_${yaw}_0`, k * (1 - open - shut)], [`blink_${yaw}_1`, k * shut]); }
      } else if (state === "walk" || state === "run") {
        const c = cycle(state, dir), all = c.travel[c.n], d = gone % all; let i = 0; while (i < c.n - 1 && c.travel[i + 1] <= d) i++;
        now2 = [[`${state}_${dir}_${String(i).padStart(2, "0")}`, 1]];
      } else if (state === "wave") { const i = Math.floor(pos) % D.wave, u = pos % 1; now2 = [[`wave_${String(i).padStart(2, "0")}`, 1 - u], [`wave_${String((i + 1) % D.wave).padStart(2, "0")}`, u]]; }
      else { const n = state === "up" || state === "down" ? D.up : N, back = state === "stop" || state === "down", i = clamp(Math.floor(pos), 0, n - 1), q = back ? n - 1 - i : i; now2 = [[n === D.up && (state === "up" || state === "down") ? `up_${q}` : `start_${dir}_${q}`, 1]]; }
      let list = now2;
      if (fade > 0 && prev) { fade -= dt * 11; const k = smooth(clamp(fade, 0, 1)); if (k > 0) list = [...now2.map(([n, w]) => [n, w * (1 - k)]), ...prev.map(([n, w]) => [n, w * k])]; else prev = null; }
      E.draw(list);
      box.style.transform = `translate(${(x - H * VIEW[0] / 2).toFixed(1)}px, ${(y - H * (VIEW[1] - .1)).toFixed(1)}px)`;
      box.classList.toggle("goes", going);
      raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && on) raf = requestAnimationFrame(tick); };

    /* she never stands in the way: over text, pictures and buttons she turns faint and lets presses through */
    const solid = el => el && el.closest("a, button, input, select, textarea, label, summary, h1, h2, h3, p, li, img, canvas:not(.ribbon), video, dialog, .panel, .agent, .field, form");
    const under = (a, b) => document.elementsFromPoint(a, b).find(e => !e.closest(".girl, .halo, .tassel"));
    const clear = () => { if (box.hidden) return; if (atHome && !document.hidden) { tx = home(); ty = low(); if (Math.abs(ty - y) > 60) y = ty; } let k = 0; for (const [a, b] of [[0, .2], [0, .8], [0, 1.35], [-.18, .5], [.18, .5], [-.16, 1.1], [.16, 1.1]]) if (solid(under(x + a * H, y - b * H))) k++; box.classList.toggle("faint", k > 0);
      /* after a while, or sooner when she is over something, she walks back to her place */
      if (atHome || Math.hypot(tx - x, ty - y) > 3 || agent && !agent.hidden || performance.now() < hiUntil) rest = 0; else if (along) { if (k > 1 && ++rest > 6 && !phone) { rest = 0; ax = -1e4; near(); } } else if ((rest += k > 2 ? 4 : 1) > 40) { go(home(), low()); atHome = true; } };
    setInterval(clear, 350);

    /* When she has been asked to come along, she follows the pointer. She picks the emptiest place beside it, so that she does not stand on words or
       buttons, and leaves small movements alone. While the visitor types, chats, uses the menu or reads a window she stays where she is */
    const busy = () => agent && !agent.hidden || root.classList.contains("spread") || document.querySelector("dialog[open]") || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || String(getSelection()) || performance.now() < hiUntil || tired();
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
      go(e.clientX, e.clientY + H * .1);
    });
    hit.onclick = e => {
      /* a link under her keeps its press */
      const below = under(e.clientX, e.clientY)?.closest("a, button, input, select, textarea, summary, label");
      if (e.detail && box.classList.contains("faint") && below) { below.focus({ preventScroll: true }); below.click(); return; }
      along ? stay() : come();
    };
    const pick = list => list[(pick[list[0]] = (pick[list[0]] ?? -1) + 1) % list.length];
    const COMING = phone ? ["Okay! Tap where I should go.", "I'm ready. Tap a free spot!"] : ["Okay, I'm coming!", "Let's go! I'm right behind you.", "Lead the way!"], WAIT = ["I'll wait here.", "Okay, back to my place.", "Call me when you need me."];
    const mode = v => { along = v; hit.setAttribute("aria-pressed", v); box.classList.toggle("along", v); };
    const come = () => { mode(true); hiUntil = 0; after = null; rest = 0; talk(pick(COMING), true); };
    const stay = () => { mode(false); talk(pick(WAIT), true); if (ready()) { go(home(), low()); atHome = true; } };
    ask.onclick = () => { says.classList.remove("on"); chat(); };
    const back = document.querySelector(".girl-back"), hide = () => { box.hidden = true; back.hidden = false; on = false; };
    box.querySelector(".girl-off").onclick = () => { hide(); put("tpk-girl", "off"); };
    back.onclick = () => { back.hidden = true; box.hidden = false; on = true; put("tpk-girl", "met"); atHome = false; y = ty = low(); x = innerWidth + H * .5; tx = home(); last = performance.now(); after = () => { atHome = true; greet(); }; wake(); };
    addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; gaze = clamp((e.clientX - x) / innerWidth * 1.8, -1, 1); px = e.clientX; py = e.clientY; movedAt = performance.now(); }, { passive: true });
    addEventListener("resize", () => { mode(false); const r = innerWidth ? x / innerWidth : 1; set(); atHome = true; x = tx = home(); y = ty = low(); });
    /* when the chat is open she stands beside it */
    if (agent) new MutationObserver(() => { mode(false); if (!ready()) return void box.classList.toggle("away", !agent.hidden); if (agent.hidden) { go(home(), low()); atHome = true; } else if (innerWidth <= 760) { box.classList.add("away"); return; } else go(agent.offsetLeft - H * .5, low()); box.classList.remove("away"); }).observe(agent, { attributes: true, attributeFilter: ["hidden"] });
    document.addEventListener("visibilitychange", () => { last = performance.now(); wake(); });
    /* on every opening and refresh she walks in and welcomes the visitor. On the next pages she is simply there */
    const fresh = root.classList.contains("loaded");
    const HELLO = "Hello! Welcome to TPK Academy!";
    const sheets = [...new Set(Object.values(D.frames).map(f => f[0]))], later = ["walk_f", "walk_b"];
    /* standing and waving first. The walk may take a little longer on a slow line, then she is simply there */
    Promise.all(sheets.filter(n => !n.startsWith("walk")).map(E.load)).then(() => Promise.race([Promise.all(sheets.filter(n => n.startsWith("walk") && !later.includes(n)).map(E.load)), new Promise(ok => setTimeout(ok, 2500))])).then(() => new Promise(ok => { const wait = () => document.querySelector(".loader") ? setTimeout(wait, 60) : ok(); wait(); })).then(() => {
      set(); y = ty = low(); tx = home();
      if (get("tpk-girl") === "off") hide(); else box.hidden = false;
      if (!fresh || calm) x = tx; else { x = innerWidth + H * .5; after = () => { greet(null, HELLO); setTimeout(() => { if (!along && !box.hidden && agent?.hidden !== false) talk(phone ? "Tap me and I'll come with you." : "Click me and I'll follow you."); }, 5200); }; if (!ready()) { x = tx; box.classList.add("pops"); } }
      last = performance.now(); wake(); window.girl = { go, greet, come, stay, box, at: () => [x, y, H], state: () => state };
      setTimeout(() => sheets.filter(n => later.includes(n)).map(E.load), 2500);
    }, () => box.remove());
  };

  /* hidden, she stays away on the next pages of this visit, with a small button to call her. A refresh or a new visit brings her back */
  if (get("tpk-girl") === "off" && performance.getEntriesByType("navigation")[0]?.type === "reload") put("tpk-girl", "met");
  const load = () => { const s = document.createElement("script"); s.src = "js/girl-data.js?v=" + (document.querySelector('script[src*="girl.js"]')?.src.split("v=")[1] || 1); s.onload = () => start(window.GIRL); document.body.append(s); };
  const soon = () => setTimeout(load, 60);
  if (document.readyState === "complete") soon(); else addEventListener("load", soon);
})();
