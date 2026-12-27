/* The flat world map. <canvas class="world"> shows every country in LANDS and opens the page of the one that is pressed.
   With data-to="Germany" it shows only the way from Sri Lanka to that country, with data-medicine the countries in MEDICINE. It uses the land dots of js/globe.js */
$$("canvas.world").forEach(cv => {
  const g = cv.getContext("2d"), box = cv.parentElement, to = cv.dataset.to, med = "medicine" in cv.dataset, HOME = [79.9, 6.9];
  const pins = to ? LANDS.filter(l => l.name === to) : med ? MEDICINE.flatMap(m => m.lands).map(name => ({ name, at: MEDICINE_AT[name] })) : LANDS, links = to ? [] : $$(med ? "#medic a:not(.else)" : "#lands a");
  const ALL = med ? "All countries" : "Whole world", FAR = med ? [64, 30, 200] : [24, 17, 318];
  const VIEWS = { [ALL]: FAR, Europe: [12, 50, 78], "Asia and Pacific": [118, 0, 215], "North America": [-98, 44, 100] };
  let W = 0, H = 0, dpr = 1, cam = [...FAR], aim = [...cam], view = ALL, now = 0, since = performance.now(), held = false, seen = false, raf = 0, born = 0, dirty = true;
  const sheet = document.createElement("canvas"), p = sheet.getContext("2d");
  if (med) delete VIEWS["North America"];
  const k = () => W / cam[2], put = ([lon, lat]) => [W / 2 + (lon - cam[0]) * k(), H / 2 - (lat - cam[1]) * k()];
  if (to) {
    const a = pins[0].at, wide = Math.abs(a[0] - HOME[0]), tall = Math.abs(a[1] - HOME[1]);
    aim = cam = [(a[0] + HOME[0]) / 2, (a[1] + HOME[1]) / 2 + 6, Math.max(wide * 1.55, tall * 3.4, 70)];
  }
  const fit = () => {
    W = cv.clientWidth; H = cv.clientHeight; dpr = Math.min(devicePixelRatio || 1, 1.6);
    cv.width = sheet.width = W * dpr; cv.height = sheet.height = H * dpr;
    if (to) { const a = pins[0].at, tall = Math.abs(a[1] - HOME[1]) + 34; aim[2] = cam[2] = Math.max(Math.abs(a[0] - HOME[0]) * 1.55, tall * W / H, 70); }
    dirty = true; go();
  };
  /* the land. On arrival the dots appear in a ring that spreads from Sri Lanka */
  const land = t => {
    const age = calm ? 9 : (t - born) / 1000, s = k(), r = Math.min(s * 1.25, 13), [hx, hy] = put(HOME);
    p.setTransform(dpr, 0, 0, dpr, 0, 0); p.clearRect(0, 0, W, H); p.fillStyle = "#8fc2b0"; p.beginPath();
    for (let i = 0; i < LAND.length; i += 2) {
      const x = W / 2 + (LAND[i] / 10 - cam[0]) * s, y = H / 2 - (LAND[i + 1] / 10 - cam[1]) * s;
      if (x < -9 || x > W + 9 || y < -9 || y > H + 9) continue;
      const q = age > 3 ? 1 : Math.max(0, Math.min(1, age * 2.2 - Math.hypot(x - hx, y - hy) / W * 3.2)), z = r * q * (q < 1 ? 1.5 - q * .5 : 1);
      if (z > .1) { p.moveTo(x + z, y); p.arc(x, y, z, 0, 6.3); }
    }
    p.fill();
    return age <= 3;
  };
  const way = (a, b) => { const [x0, y0] = put(a), [x1, y1] = put(b), d = Math.hypot(x1 - x0, y1 - y0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - d * .24; return u => { const v = 1 - u; return [v * v * x0 + 2 * v * u * mx + u * u * x1, v * v * y0 + 2 * v * u * my + u * u * y1]; }; };
  const label = (x, y, text, back, ink) => {
    g.font = '600 16px "Funnel Display","Segoe UI",sans-serif';
    const w = g.measureText(text).width + 22, tx = Math.max(6, Math.min(W - w - 6, x - w / 2)), ty = Math.min(H - 34, y - 42 < 4 ? y + 12 : y - 42);
    g.fillStyle = back; g.beginPath(); g.roundRect(tx, ty, w, 30, 10); g.fill(); g.fillStyle = ink; g.textBaseline = "middle"; g.fillText(text, tx + 11, ty + 16);
  };
  const draw = t => {
    raf = 0;
    if (!seen) return;
    if (!held && !to && view === ALL && t - since > 3600) pick((now + 1) % pins.length);
    const far = Math.abs(aim[0] - cam[0]) + Math.abs(aim[1] - cam[1]) + Math.abs(aim[2] - cam[2]);
    if (far > .05) { cam = cam.map((v, i) => v + (aim[i] - v) * (calm ? 1 : .11)); dirty = true; }
    if (dirty) dirty = land(t);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(sheet, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const on = pins[now], f = way(HOME, on.at), grow = calm ? 1 : Math.min(1, Math.max(0, (t - since - 100) / 900));
    const small = Math.max(3.5, Math.min(6, W / 200));
    pins.forEach(l => { if (l === on) return; const [x, y] = put(l.at); g.fillStyle = "#9fe8c9"; g.beginPath(); g.arc(x, y, small, 0, 7); g.fill(); });
    g.strokeStyle = "#8fb0ff"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); g.moveTo(...f(0)); for (let i = 1; i <= 40 * grow; i++) g.lineTo(...f(i / 40)); g.stroke();
    const [hx, hy] = put(HOME), [x, y] = put(on.at), beat = calm ? .4 : (t / 1500) % 1;
    g.fillStyle = "#2f6bff"; g.beginPath(); g.arc(hx, hy, small + 1.5, 0, 7); g.fill();
    if (grow === 1) {
      g.strokeStyle = `rgba(255,255,255,${1 - beat})`; g.lineWidth = 2; g.beginPath(); g.arc(x, y, small + 2 + beat * 18, 0, 7); g.stroke();
      if (!calm) { const [ax, ay] = f(((t - since) / 2400) % 1); g.fillStyle = "#fff"; g.beginPath(); g.arc(ax, ay, 4.5, 0, 7); g.fill(); }
    }
    g.fillStyle = "#9fe8c9"; g.beginPath(); g.arc(x, y, small + 2.5, 0, 7); g.fill();
    if (Math.hypot(x - hx, y - hy) > 60) label(hx, hy + 56, "Sri Lanka", "#9fe8c9", "#06281f");
    /* closer up there is room for the names of the others too */
    if (view !== ALL) {
      g.font = '600 14px "Funnel Display","Segoe UI",sans-serif'; g.textBaseline = "middle"; g.lineWidth = 5; g.lineJoin = "round"; g.strokeStyle = "#06281f"; g.fillStyle = "#fff";
      const w0 = g.measureText(on.name).width + 34, used = [[x - w0 / 2, y - 46, w0, 58]];
      for (const l of pins) {
        const [a, b] = put(l.at), n = spot(l), w = g.measureText(n).width, q = [a - w / 2 - 3, b + 8, w + 6, 20];
        if (l === on || q[0] < 0 || q[0] + q[2] > W || q[1] < 0 || q[1] + 20 > H || used.some(o => q[0] < o[0] + o[2] && o[0] < q[0] + q[2] && q[1] < o[1] + o[3] && o[1] < q[1] + q[3])) continue;
        used.push(q); g.strokeText(n, a - w / 2, b + 19); g.fillText(n, a - w / 2, b + 19);
      }
    }
    label(x, y, on.name, "#fff", "#06281f");
    if (!calm || dirty || far > .05) go();
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const pick = i => { if (i !== now) { now = i; since = performance.now(); } links.forEach((x, n) => x.classList.toggle("on", n === i)); go(); };
  new ResizeObserver(fit).observe(cv);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) { if (!born) { born = since = performance.now(); dirty = true; } go(); } }, { threshold: .15 }).observe(cv);
  document.fonts?.ready.then(go);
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
  const under = (e, reach) => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return pins.map((l, i) => { const [a, b] = put(l.at); return [Math.hypot(a - x, b - y), i]; }).filter(d => d[0] < reach).sort((a, b) => a[0] - b[0]); };
  cv.onpointermove = e => { if (e.pointerType === "touch") return; const hit = under(e, 26)[0]; cv.style.cursor = hit ? "pointer" : ""; held = !!hit; if (hit) pick(hit[1]); };
  cv.onpointerleave = () => { held = false; since = Math.max(since, performance.now() - 1500); };
  /* a finger on a crowded place moves closer first */
  cv.onclick = e => {
    const touch = e.pointerType === "touch", hit = under(e, touch ? 34 : 32);
    if (!hit.length) return;
    if (touch && hit.length > 1 && view === ALL) { look(near(pins[hit[0][1]])); pick(hit[0][1]); return; }
    pick(hit[0][1]); links[hit[0][1]].click();
  };
});
