/* The flat world map. <canvas class="world"> shows every country in LANDS and opens the page of the one that is pressed.
   With data-to="Germany" it shows only the way from Sri Lanka to that country, with data-medicine the countries in MEDICINE. The shapes of the
   countries come from js/world-map.js. The countries on the page's list are brighter, and the chosen one is blue as a whole. The map can be dragged */
$$("canvas.world").forEach(cv => {
  const g = cv.getContext("2d"), box = cv.parentElement, to = cv.dataset.to, med = "medicine" in cv.dataset, HOME = [79.9, 6.9];
  const pins = to ? LANDS.filter(l => l.name === to) : med ? MEDICINE.flatMap(m => m.lands).map(name => ({ name, at: MEDICINE_AT[name] })) : LANDS, links = to ? [] : $$(med ? "#medic a:not(.else)" : "#lands a");
  const ALL = med ? "All countries" : "Whole world", FAR = med ? [64, 34, 212] : [16, 20, 336];
  const VIEWS = { [ALL]: FAR, Europe: [12, 57, 82], "Asia and Pacific": [118, 0, 215], "North America": [-98, 47, 112] };
  /* the lands: a drawn shape each, and which pin it belongs to */
  const NAMES = { "United Arab Emirates (Dubai)": "United Arab Emirates" }, ofPin = new Map(pins.map((l, i) => [NAMES[l.name] || l.name, i]));
  const lands = WORLD.map(([name, at, wide, d]) => ({ name, at, wide, path: new Path2D(d), pin: ofPin.get(name) ?? -1 })), listed = lands.filter(l => l.pin >= 0);
  const shape = pins.map((_, i) => listed.find(l => l.pin === i));
  let W = 0, H = 0, dpr = 1, cam = [...FAR], aim = [...cam], view = ALL, now = 0, since = performance.now(), held = false, seen = false, raf = 0, born = 0, dirty = true;
  const sheet = document.createElement("canvas"), p = sheet.getContext("2d");
  if (med) delete VIEWS["North America"];
  const k = () => W / cam[2], put = ([lon, lat]) => [W / 2 + (lon - cam[0]) * k(), H / 2 - (WORLD_LAT(lat) - cam[1]) * k()];
  if (to) {
    const a = pins[0].at, wide = Math.abs(a[0] - HOME[0]), tall = Math.abs(a[1] - HOME[1]);
    aim = cam = [(a[0] + HOME[0]) / 2, (WORLD_LAT(a[1]) + HOME[1]) / 2 + 6, Math.max(wide * 1.55, tall * 3.4, 70)];
  }
  const fit = () => {
    W = cv.clientWidth; H = cv.clientHeight; dpr = Math.min(devicePixelRatio || 1, 1.6);
    cv.width = sheet.width = W * dpr; cv.height = sheet.height = H * dpr;
    if (to) { const a = pins[0].at, tall = Math.abs(WORLD_LAT(a[1]) - HOME[1]) + 34; aim[2] = cam[2] = Math.max(Math.abs(a[0] - HOME[0]) * 1.55, tall * W / H, 70); }
    dirty = true; go();
  };
  /* the land, drawn on a sheet of its own, and again only when the map moves. On arrival it opens in a circle around Sri Lanka */
  const place = c => { const s = k() / WORLD_SCALE * dpr; c.setTransform(s, 0, 0, s, (W / 2 - cam[0] * k()) * dpr, (H / 2 + cam[1] * k()) * dpr); };
  const land = () => {
    p.setTransform(1, 0, 0, 1, 0, 0); p.clearRect(0, 0, sheet.width, sheet.height); place(p);
    p.lineJoin = "round"; p.lineWidth = Math.min(1.1, .55 + k() * .05) * WORLD_SCALE / k();
    for (const l of lands) { p.fillStyle = l.name === "Sri Lanka" ? "#1f55e0" : l.pin >= 0 ? "#2b9470" : "#14533f"; p.strokeStyle = l.pin >= 0 ? "#a5e6cb" : "#4c927a"; p.fill(l.path); p.stroke(l.path); }
    /* names, where there is room: first the countries of the list, then the widest ones */
    p.setTransform(dpr, 0, 0, dpr, 0, 0); p.textAlign = "center"; p.textBaseline = "middle"; p.lineJoin = "round";
    const used = [], big = W > 700;
    for (const l of [...listed, ...lands.filter(x => x.pin < 0)]) {
      if (l.name === "Sri Lanka" || l.pin === now) continue;
      const mine = l.pin >= 0, size = mine ? big ? 14 : 12 : big ? 12 : 11, room = l.wide * k(), x = W / 2 + (l.at[0] - cam[0]) * k(), y = H / 2 - (l.at[1] - cam[1]) * k();
      p.font = `${mine ? 600 : 500} ${size}px "Satoshi","Segoe UI",sans-serif`;
      const w = p.measureText(l.name).width, q = [x - w / 2 - 4, y - size * .7, w + 8, size * 1.4];
      if (w > room * (mine ? 1.5 : 1) || q[0] < 0 || q[0] + q[2] > W || q[1] < 0 || q[1] + q[3] > H || used.some(o => q[0] < o[0] + o[2] && o[0] < q[0] + q[2] && q[1] < o[1] + o[3] && o[1] < q[1] + q[3])) continue;
      used.push(q); p.lineWidth = 3; p.strokeStyle = mine ? "#0d4733" : "#0a3527"; p.fillStyle = mine ? "#fff" : "#cfe9de"; p.strokeText(l.name, x, y); p.fillText(l.name, x, y);
    }
  };
  const way = (a, b) => { const [x0, y0] = put(a), [x1, y1] = put(b), d = Math.hypot(x1 - x0, y1 - y0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - d * .24; return u => { const v = 1 - u; return [v * v * x0 + 2 * v * u * mx + u * u * x1, v * v * y0 + 2 * v * u * my + u * u * y1]; }; };
  const label = (x, y, text, back, ink) => {
    g.font = '600 16px "Satoshi","Segoe UI",sans-serif';
    const w = g.measureText(text).width + 22, tx = Math.max(6, Math.min(W - w - 6, x - w / 2)), ty = Math.min(H - 34, y - 42 < 4 ? y + 12 : y - 42);
    g.fillStyle = back; g.beginPath(); g.roundRect(tx, ty, w, 30, 10); g.fill(); g.fillStyle = ink; g.textBaseline = "middle"; g.fillText(text, tx + 11, ty + 16);
  };
  const draw = t => {
    raf = 0;
    if (!seen) return;
    if (!held && !to && view === ALL && t - since > 3600) pick((now + 1) % pins.length);
    const far = Math.abs(aim[0] - cam[0]) + Math.abs(aim[1] - cam[1]) + Math.abs(aim[2] - cam[2]);
    if (far > .05) { cam = cam.map((v, i) => v + (aim[i] - v) * (calm ? 1 : .11)); dirty = true; }
    if (dirty) { land(); dirty = false; }
    const age = calm ? 9 : Math.max(0, (t - born) / 1300);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.save();
    if (age < 1) { const [a, b] = put(HOME); g.beginPath(); g.arc(a * dpr, b * dpr, (1 - (1 - age) ** 2) * Math.hypot(W, H) * dpr, 0, 7); g.clip(); }
    g.drawImage(sheet, 0, 0);
    /* the chosen country lights up as a whole */
    const lit = listed.find(l => l.pin === now);
    if (lit) { place(g); g.globalAlpha = calm ? 1 : Math.max(0, Math.min(1, (t - since) / 350)); g.fillStyle = "#3d7bff"; g.fill(lit.path); g.strokeStyle = "#fff"; g.lineJoin = "round"; g.lineWidth = 1.6 * WORLD_SCALE / k(); g.stroke(lit.path); g.globalAlpha = 1; }
    g.restore(); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const on = pins[now], f = way(HOME, on.at), grow = calm ? 1 : Math.min(1, Math.max(0, (t - since - 100) / 900));
    const small = Math.max(3.5, Math.min(6, W / 200));
    pins.forEach((l, i) => { const s = shape[i]; if (l === on || s && s.wide * k() > 26) return; const [x, y] = put(l.at); g.fillStyle = "#9fe8c9"; g.beginPath(); g.arc(x, y, small, 0, 7); g.fill(); });
    g.strokeStyle = "#cfe0ff"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); g.moveTo(...f(0)); for (let i = 1; i <= 40 * grow; i++) g.lineTo(...f(i / 40)); g.stroke();
    const [hx, hy] = put(HOME), [x, y] = put(on.at), beat = calm ? .4 : (t / 1500) % 1;
    g.fillStyle = "#fff"; g.beginPath(); g.arc(hx, hy, small + 1.5, 0, 7); g.fill();
    if (grow === 1) {
      g.strokeStyle = `rgba(255,255,255,${1 - beat})`; g.lineWidth = 2; g.beginPath(); g.arc(x, y, small + 2 + beat * 18, 0, 7); g.stroke();
      if (!calm) { const [ax, ay] = f(((t - since) / 2400) % 1); g.fillStyle = "#fff"; g.beginPath(); g.arc(ax, ay, 4.5, 0, 7); g.fill(); }
    }
    g.fillStyle = "#9fe8c9"; g.beginPath(); g.arc(x, y, small + 2.5, 0, 7); g.fill();
    if (Math.hypot(x - hx, y - hy) > 60) label(hx, hy + 56, "Sri Lanka", "#9fe8c9", "#06281f");
    label(x, y, on.name, "#fff", "#06281f");
    if (!calm || dirty || far > .05) go();
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const pick = i => { if (i !== now) { now = i; since = performance.now(); dirty = true; } links.forEach((x, n) => x.classList.toggle("on", n === i)); go(); };
  new ResizeObserver(fit).observe(cv);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) { if (!born) { born = since = performance.now(); dirty = true; } go(); } }, { threshold: .15 }).observe(cv);
  document.fonts?.ready.then(() => { dirty = true; go(); });
  if (to) return;
  pick(0);
  links.forEach((x, i) => { x.onpointerenter = x.onfocus = () => { held = true; pick(i); }; x.onpointerleave = x.onblur = () => { held = false; since = performance.now(); }; });
  /* closer views, because the countries of Europe lie close together */
  const bar = document.createElement("div"); bar.className = "zooms"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Part of the map");
  bar.innerHTML = Object.keys(VIEWS).map(v => `<button aria-pressed="${v === view}">${v}</button>`).join("");
  box.append(bar);
  const look = v => {
    view = v; aim = [...VIEWS[v]]; aim[2] = Math.max(aim[2], v === ALL ? 0 : aim[2] * Math.min(1, W / H / 2.2));
    if (W < 700 && v !== ALL && v !== "Asia and Pacific") aim[2] *= .72;
    $$("button", bar).forEach(b => b.setAttribute("aria-pressed", b.textContent === v));
    if (v !== ALL) { const i = pins.findIndex(l => near(l) === v); if (near(pins[now]) !== v) pick(i); }
    go();
  };
  const near = l => l.at[0] < -40 ? "North America" : l.at[0] < 35 && l.at[1] > 34 ? "Europe" : "Asia and Pacific";
  $$("button", bar).forEach(b => { b.onclick = () => look(b.textContent); });
  /* the country under the pointer: its shape, or the nearest pin of a small one */
  const under = (e, reach) => {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const pin = pins.map((l, i) => { const [a, b] = put(l.at); return [Math.hypot(a - x, b - y), i]; }).filter(d => d[0] < (shape[d[1]]?.wide * k() > 60 ? 0 : reach)).sort((a, b) => a[0] - b[0]);
    p.save(); place(p); const l = listed.find(l => p.isPointInPath(l.path, x * dpr, y * dpr)); p.restore();
    return l ? [[0, l.pin], ...pin.filter(d => d[1] !== l.pin)] : pin;
  };
  let grab = null, moved = false;
  cv.onpointerdown = e => { if (e.button) return; grab = [e.clientX, e.clientY, ...cam]; moved = false; };
  const drag = e => {
    if (!grab) return false;
    const dx = e.clientX - grab[0], dy = e.clientY - grab[1];
    if (!moved && Math.hypot(dx, dy) < 7) return false;
    if (!moved) { moved = held = true; cv.setPointerCapture(e.pointerId); cam[2] = aim[2]; }
    const w = aim[2], h = w * H / W, hold = (v, a, b) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), v));
    aim[0] = hold(grab[2] - dx / k(), -178 + w * .32, 180 - w * .32); aim[1] = hold(grab[3] + dy / k(), -60 + h * .32, 100 - h * .32); cam = [...aim]; dirty = true; go();
    return true;
  };
  cv.onpointermove = e => { if (drag(e) || e.pointerType === "touch") return; const hit = under(e, 20)[0]; cv.style.cursor = hit ? "pointer" : ""; held = !!hit; if (hit) pick(hit[1]); };
  cv.onpointerup = cv.onpointercancel = () => { grab = null; if (moved) { held = false; since = Math.max(since, performance.now() - 1500); } };
  cv.onpointerleave = () => { if (grab && moved) return; grab = null; held = false; since = Math.max(since, performance.now() - 1500); };
  /* a finger on a crowded place moves closer first */
  cv.onclick = e => {
    if (moved) { moved = false; return; }
    const touch = e.pointerType === "touch", hit = under(e, touch ? 34 : 24);
    if (!hit.length) return;
    if (touch && hit.length > 1 && view === ALL) { look(near(pins[hit[0][1]])); pick(hit[0][1]); return; }
    pick(hit[0][1]); links[hit[0][1]].click();
  };
});
