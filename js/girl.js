/* The 3D student counsellor. She stands at the lower edge of the page, walks to an empty spot when it is pressed, and says hi and opens
   the chat when she is pressed. The page is ready before she is loaded. She is drawn on one small canvas that moves with her.
   Model: "Rain Rig" (CC BY) Blender Foundation | studio.blender.org */
(() => {
  const root = document.documentElement, calm = root.classList.contains("calm");
  if (root.classList.contains("look")) return;
  const get = k => { try { return sessionStorage.getItem(k); } catch { return null; } }, put = (k, v) => { try { sessionStorage.setItem(k, v); } catch {} };
  const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = t => t * t * (3 - 2 * t);
  const TAU = Math.PI * 2, bump = (x, at, w) => { let d = ((x - at) % TAU + TAU * 1.5) % TAU - Math.PI; d /= w; return Math.abs(d) >= 1 ? 0 : (1 + Math.cos(d * Math.PI)) / 2; };

  /* ---- the engine: one mesh, one picture, 57 bones, four faces ---- */
  const engine = (cv, D) => {
    const gl = cv.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power" });
    if (!gl) return null;
    const M = D.meta, raw = Uint8Array.from(atob(D.bin), c => c.charCodeAt(0)).buffer, n = M.n, o = M.off, NB = M.bones.length;
    const pos = new Float32Array(n * 3), q = new Uint16Array(raw, o[0], n * 3);
    for (let i = 0; i < n * 3; i++) pos[i] = q[i] / 65535 * M.size[i % 3] + M.lo[i % 3];
    const base = pos.slice(), faces = M.morphs.map((_, k) => ({ at: new Uint16Array(raw, o[6 + k * 2], M.mor[k]), by: new Int16Array(raw, o[7 + k * 2], M.mor[k] * 3) }));
    const VS = `#version 300 es
      precision highp float; layout(location=0) in vec3 p; layout(location=1) in vec3 nn; layout(location=2) in vec2 uv; layout(location=3) in vec4 col; layout(location=4) in vec4 j; layout(location=5) in vec4 w;
      uniform vec4 B[${NB * 3}]; uniform mat4 V; out vec3 N; out vec3 P; out vec2 U; out vec3 C;
      void main() { mat4 m = mat4(0.); for (int k = 0; k < 4; k++) { int i = int(j[k] + .5) * 3; m += w[k] * mat4(B[i], B[i+1], B[i+2], vec4(0,0,0,1)); }
        vec4 q = vec4(p, 1.) * m; N = (vec4(nn, 0.) * m).xyz; P = q.xyz; U = uv; C = col.rgb; gl_Position = V * vec4(q.xyz, 1.); }`;
    const FS = `#version 300 es
      precision highp float; in vec3 N; in vec3 P; in vec2 U; in vec3 C; uniform sampler2D T; uniform vec3 eye; uniform float dark; out vec4 o;
      void main() { vec3 n = normalize(N); if (!gl_FrontFacing) n = -n; vec3 v = normalize(eye - P); vec3 t = texture(T, U).rgb; vec3 a = t * t * C;
        vec3 key = normalize(vec3(.55, .75, .85)); float d = max(0., (dot(n, key) + .35) / 1.35); d = d * d * .55 + d * .45;
        float side = max(0., dot(n, normalize(vec3(-.9, .25, .35)))), up = n.y * .5 + .5;
        vec3 l = vec3(1.12, 1.05, .98) * d * 1.02 + mix(vec3(.20, .22, .27), vec3(.42, .47, .55), up) + vec3(.24, .36, .60) * side * .42;
        vec3 h = normalize(key + v); float s = pow(max(0., dot(n, h)), 34.) * .13, r = pow(1. - max(0., dot(n, v)), 3.2);
        vec3 c = a * l + s + r * mix(vec3(.05, .07, .09), vec3(.20, .42, .52), dark) * (.35 + .65 * up);
        c = c / (1. + max(0., max(c.r, max(c.g, c.b)) - .82) * .55); o = vec4(pow(clamp(c, 0., 1.), vec3(.4545)), 1.); }`;
    const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(x)); return null; } gl.attachShader(pr, x); }
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return null; }
    gl.useProgram(pr);
    const buf = (loc, data, size, type, norm, use = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, use); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, type, norm, 0, 0); return b; };
    const pb = buf(0, pos, 3, gl.FLOAT, false, gl.DYNAMIC_DRAW);
    buf(1, new Int8Array(raw, o[1], n * 4), 4, gl.BYTE, true); buf(2, new Uint16Array(raw, o[2], n * 2), 2, gl.UNSIGNED_SHORT, true); buf(3, new Uint8Array(raw, o[3], n * 4), 4, gl.UNSIGNED_BYTE, true);
    buf(4, new Uint8Array(raw, o[4], n * 4), 4, gl.UNSIGNED_BYTE, false); buf(5, new Uint8Array(raw, o[5], n * 4), 4, gl.UNSIGNED_BYTE, true);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(raw, o[o.length - 1], M.t), gl.STATIC_DRAW);
    gl.enable(gl.DEPTH_TEST);
    const u = k => gl.getUniformLocation(pr, k), uB = u("B"), uV = u("V"), uE = u("eye"), uD = u("dark");
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const im = new Image(), ready = new Promise((ok, no) => { im.onload = () => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); ok(); }; im.onerror = no; });
    im.src = D.tex;
    const id = {}; M.bones.forEach((b, i) => { id[b[0]] = i; });
    const W = M.bones.map(() => new Float32Array(12)), B = new Float32Array(NB * 12), was = [];
    /* rotations are about the axes of the page: x to the side, y up, z towards the visitor; z is applied first */
    const pose = (P, turn, lift) => {
      M.bones.forEach(([name, dad, px, py, pz], i) => {
        const [ax, ay, az] = P[name] || [0, 0, 0], a = Math.cos(ax), b = Math.sin(ax), c = Math.cos(ay), d = Math.sin(ay), e = Math.cos(az), f = Math.sin(az);
        const R = [c * e, -c * f, d, a * f + b * d * e, a * e - b * d * f, -b * c, b * f - a * d * e, b * e + a * d * f, a * c], w = W[i];
        let p, x, y, z;
        if (dad < 0) { const s = Math.sin(turn), k = Math.cos(turn); p = [k, 0, s, 0, 0, 1, 0, lift, -s, 0, k, 0]; x = px; y = py; z = pz; }
        else { p = W[dad]; const h = M.bones[dad]; x = px - h[2]; y = py - h[3]; z = pz - h[4]; }
        for (let r = 0; r < 3; r++) { const g = r * 4; for (let k = 0; k < 3; k++) w[g + k] = p[g] * R[k] + p[g + 1] * R[3 + k] + p[g + 2] * R[6 + k]; w[g + 3] = p[g] * x + p[g + 1] * y + p[g + 2] * z + p[g + 3]; }
        for (let r = 0; r < 3; r++) { const g = r * 4, t = i * 12 + g; B[t] = w[g]; B[t + 1] = w[g + 1]; B[t + 2] = w[g + 2]; B[t + 3] = w[g + 3] - w[g] * px - w[g + 1] * py - w[g + 2] * pz; }
      });
    };
    const at = (name, x = 0, y = 0, z = 0) => { const w = W[id[name]]; return [0, 4, 8].map(g => w[g] * x + w[g + 1] * y + w[g + 2] * z + w[g + 3]); };
    /* the lowest point of the two soles */
    const sole = () => { let low = 9; for (const s of "LR") { for (const [b, z] of [["foot", -.05], ["toe", 0], ["toe", .07]]) low = Math.min(low, at(b + s, 0, b === "toe" ? -.025 : -.077, z)[1]); } return low; };
    const look = f => {
      if (f.every((x, i) => Math.abs(x - (was[i] || 0)) < .004)) return;
      pos.set(base); f.forEach((k, m) => { was[m] = k; if (Math.abs(k) < .004) return; const { at, by } = faces[m], s = k / 200000; for (let i = 0; i < at.length; i++) { const v = at[i] * 3; pos[v] += by[i * 3] * s; pos[v + 1] += by[i * 3 + 1] * s; pos[v + 2] += by[i * 3 + 2] * s; } });
      gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
    };
    /* the camera looks from a little above her waist. The canvas is VIEW_W by VIEW_H of her world */
    const draw = (view, dark) => {
      const w = cv.width, h = cv.height, dist = 7, ey = 1.05, near = 4, far = 11, sx = 2 * dist / view[0], sy = 2 * dist / view[1], mid = view[1] / 2 - .1;
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      /* a shifted lens: the eye is at ey, the middle of the picture at mid */
      gl.uniformMatrix4fv(uV, false, [sx, 0, 0, 0, 0, sy, 0, 0, 0, -sy * (ey - mid) / dist, -(far + near) / (far - near), -1, 0, -sy * ey + sy * (ey - mid), (far + near) / (far - near) * dist - 2 * far * near / (far - near), dist]);
      gl.uniform3f(uE, 0, ey, dist); gl.uniform1f(uD, dark); gl.uniform4fv(uB, B);
      gl.drawElements(gl.TRIANGLES, M.t, gl.UNSIGNED_SHORT, 0);
    };
    return { gl, ready, pose, sole, look, draw, at };
  };

  /* ---- how she moves ---- */
  const OPEN = { index: .1, middle: .12, ring: .18, pinky: .22 };
  const hand = (P, s, k) => { const m = s === "L" ? -1 : 1; for (const f in OPEN) { P[f + "1" + s] = [0, 0, m * (OPEN[f] + k * .35)]; P[f + "2" + s] = [0, 0, m * (OPEN[f] + k * .5)]; } P["thumb1" + s] = [0, m * -.15, m * .12]; };
  const stand = (t, P = {}) => {
    const b = Math.sin(t * 1.9), s = Math.sin(t * .55);
    P.hips = [0, 0, s * .028]; P.spine = [.01 + b * .006, 0, -s * .02]; P.chest = [b * .012, s * .03, -s * .018]; P.neck = [.02, 0, 0]; P.head = [0, 0, s * .025];
    for (const [k, m] of [["L", 1], ["R", -1]]) { P["clav" + k] = [0, 0, m * (-.05 + b * .012)]; P["arm" + k] = [.06 + b * .01, 0, m * (-1.27 - s * m * .012)]; P["fore" + k] = [m * .25, m * -.26, 0]; P["hand" + k] = [0, m * -.08, m * -.05]; P["leg" + k] = [0, 0, m * .035 - s * .028]; P["shin" + k] = [.02, 0, 0]; P["foot" + k] = [-.02, m * .1, -m * .035]; hand(P, k, .5); }
    P.pony1 = [-.75 + b * .02, 0, s * .05]; P.pony2 = [-.45, 0, s * .06]; P.scarf = [b * .01, 0, 0];
    return P;
  };
  const step = (f, P = {}) => {
    const s = Math.sin(f), c = Math.cos(f);
    P.hips = [.03, -c * .13, s * .045]; P.spine = [.02, c * .07, -s * .03]; P.spine2 = [0, c * .06, -s * .02]; P.chest = [.01, c * .11, -s * .012]; P.neck = [0, -c * .05, 0]; P.head = [-.03 + Math.cos(f * 2) * .012, -c * .06, s * .01];
    for (const [k, m, g] of [["L", 1, f], ["R", -1, f + Math.PI]]) {
      const hip = Math.cos(g), knee = .09 + .2 * bump(g, .28 * Math.PI, .3 * Math.PI) + 1.02 * bump(g, 1.42 * Math.PI, .62 * Math.PI);
      P["leg" + k] = [-(hip * .43 + .07) - .24 * bump(g, 1.62 * Math.PI, .45 * Math.PI), 0, -m * .012]; P["shin" + k] = [knee, 0, 0];
      P["foot" + k] = [-.26 * bump(g, 1.98 * Math.PI, .32 * Math.PI) + .42 * bump(g, 1.08 * Math.PI, .34 * Math.PI) - .1 * bump(g, .6 * Math.PI, .4 * Math.PI), 0, m * .012]; P["toe" + k] = [-.38 * bump(g, .97 * Math.PI, .24 * Math.PI), 0, 0];
      P["clav" + k] = [0, m * hip * .05, m * -.04]; P["arm" + k] = [hip * .44 + .06, 0, m * -1.27]; P["fore" + k] = [m * .3, m * -(.34 - hip * .2), 0]; P["hand" + k] = [0, m * -.1, m * -.06]; hand(P, k, .8);
    }
    P.pony1 = [-.7 + Math.sin(f * 2 + .8) * .1, 0, s * .16]; P.pony2 = [-.4 + Math.sin(f * 2) * .12, 0, s * .2]; P.scarf = [-.08 + Math.sin(f * 2) * .06, 0, s * .05];
    return P;
  };
  /* the wave: her right arm goes up and the open hand swings from the elbow */
  const wave = (t, P) => { const w = Math.sin(t * 9.5); P.clavR = [0, 0, -.22]; P.armR = [0, .22, .42]; P.foreR = [0, .25, -1.95 + w * .24]; P.fore2R = [-.95, 0, 0]; P.handR = [-.5, 0, -w * .22]; hand(P, "R", -.25); P.thumb1R = [0, .1, .25]; P.head = [-.02, 0, .09]; P.spine = [0, 0, -.045]; return P; };
  const blend = (A, B, k) => { if (k <= 0) return A; const P = { ...A }; for (const n in B) { const a = A[n] || [0, 0, 0]; P[n] = B[n].map((x, i) => mix(a[i], x, k)); } return P; };
  window.GirlParts = { engine, stand, step, wave, blend };

  const VIEW = [1.5, 1.95];
  const start = D => {
    const phone = innerWidth <= 760;
    document.body.insertAdjacentHTML("beforeend", `<div class="girl" hidden><canvas aria-hidden="true"></canvas><i class="shade"></i><button class="girl-hit" aria-label="Say hi to the student counsellor and open the chat"></button><p class="girl-says" aria-hidden="true">Hi!</p><button class="girl-off" aria-label="Hide the student counsellor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><button class="girl-back" hidden>Bring back the counsellor</button>`);
    const box = document.querySelector(".girl"), cv = box.querySelector("canvas"), hit = box.querySelector(".girl-hit"), says = box.querySelector(".girl-says"), E = engine(cv, D);
    if (!E) return box.remove();
    let atHome = true, rest = 0, H, x, y, tx, ty, turn = 0, want = 0, f = 0, walk = 0, hi = 0, hiUntil = 0, last = 0, on = true, raf = 0, after = null, blink = 2, gaze = [0, 0], seen = [0, 0], face = [.5, 0, 0, 0], slow = 0, half = false, faint = 1, talkTo = 0;
    const size = () => { H = innerWidth <= 760 ? 92 : clamp(innerHeight * .19, 125, 185); const w = H * VIEW[0], d = Math.min(devicePixelRatio || 1, innerWidth <= 760 ? 1.5 : 2); box.style.width = `${w}px`; box.style.height = `${H * VIEW[1] / 1}px`; cv.width = w * d; cv.height = H * VIEW[1] * d; };
    /* H is one metre of her world on the screen: she is 1.65 of them tall. At rest she stands on the line of the first screen, or on the edge of the window */
    const sill = document.querySelector(".sill"), low = () => { const e = innerHeight - (innerWidth <= 760 ? 10 : 14), s = sill ? sill.getBoundingClientRect() : null; return s && s.top < e && s.bottom > innerHeight * .6 ? s.top + 5 : e; }, side = () => H * .42, home = () => innerWidth - side() - (innerWidth <= 760 ? 4 : 24);
    H = 1; const set = () => { size(); H = box.clientHeight / VIEW[1]; };
    const fit = () => { tx = clamp(tx, side(), innerWidth - side()); ty = clamp(ty, H * 1.7 + 84, innerHeight - 10); };
    set(); x = tx = home(); y = ty = low();
    const agent = document.querySelector("#agent");
    const go = (a, b, then) => { atHome = false; tx = a; ty = b; after = then || null; fit(); talkTo = 0; wake(); };
    const greet = then => { hiUntil = performance.now() + 2100; says.classList.toggle("left", x > innerWidth - H * 1.1); says.classList.add("on"); clearTimeout(greet.t); greet.t = setTimeout(() => says.classList.remove("on"), 2300); after = null; if (then) setTimeout(then, 1150); wake(); };
    const chat = () => { const a = document.querySelector("#agent"); if (a && a.hidden) document.querySelector(".wa")?.click(); };

    const tick = now => {
      raf = 0; if (!on || document.hidden) return;
      if (phone && (half = !half)) { raf = requestAnimationFrame(tick); return; }
      const dt = Math.min(.05, (now - last) / 1000 || .016), t = now / 1000; last = now;
      const dx = tx - x, dy = ty - y, far = Math.hypot(dx, dy), v = H * clamp(far / H * .42, 1.25, 1.9), going = far > 2 && !calm;
      if (calm) { x = tx; y = ty; }
      walk += ((going ? 1 : 0) - walk) * Math.min(1, dt * (going ? 7 : 9));
      if (going) { const s = Math.min(far, v * dt * clamp(walk * 1.15, .1, 1) * Math.min(1, .35 + far / (H * .3))); x += dx / far * s; y += dy / far * s; f = (f + s / H / 1.16 * TAU) % TAU; want = Math.abs(dx) > Math.abs(dy) * .5 ? Math.sign(dx) * mix(1.3, .9, Math.min(1, Math.abs(dy) / far)) : dy > 0 ? Math.sign(dx) * .25 : Math.sign(dx || 1) * 2.5; }
      else { want = 0; if (after) { const a = after; after = null; a(); } }
      turn += (want - turn) * Math.min(1, dt * 6.5);
      hi += ((now < hiUntil ? 1 : 0) - hi) * Math.min(1, dt * 8);
      seen[0] += (gaze[0] - seen[0]) * Math.min(1, dt * 5); seen[1] += (gaze[1] - seen[1]) * Math.min(1, dt * 5);
      let P = stand(t); P = blend(P, step(f), smooth(clamp(walk, 0, 1))); const e = smooth(clamp(hi, 0, 1)); if (e > .01) P = blend(P, wave(t, {}), e);
      const free = 1 - walk; P.neck = [P.neck[0] + seen[1] * .3 * free, P.neck[1] + seen[0] * .35 * free, P.neck[2]]; P.head = [P.head[0] + seen[1] * .35 * free, P.head[1] + seen[0] * .5 * free - turn * .28 * walk, P.head[2]];
      E.pose(P, turn, 0); E.pose(P, turn, -E.sole());
      blink -= dt; if (blink < -.16) blink = 2 + Math.random() * 3.4;
      E.look([mix(.55, 1, e), blink < 0 ? Math.sin(clamp(-blink / .16, 0, 1) * Math.PI) : 0, e * .55 * (.6 + .4 * Math.sin(t * 11)), e * .8]);
      E.draw(VIEW, root.classList.contains("dark") ? 1 : 0);
      box.style.transform = `translate(${(x - box.clientWidth / 2).toFixed(1)}px, ${(y - H * (VIEW[1] - .1)).toFixed(1)}px)`;
      box.classList.toggle("goes", going);
      raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && on) raf = requestAnimationFrame(tick); };

    /* she never stands in the way: over text, pictures and buttons she turns faint and lets presses through */
    const solid = el => el && el.closest("a, button, input, select, textarea, label, summary, h1, h2, h3, p, li, img, canvas:not(.ribbon), video, dialog, .panel, .agent, .field, form");
    const under = (a, b) => document.elementsFromPoint(a, b).find(e => !e.closest(".girl, .halo, .tassel"));
    const clear = () => { if (box.hidden) return; if (atHome && !document.hidden) { tx = home(); ty = low(); if (Math.abs(ty - y) > 60) y = ty; } let k = 0; for (const [a, b] of [[0, .2], [0, .8], [0, 1.35], [-.18, .5], [.18, .5], [-.16, 1.1], [.16, 1.1]]) if (solid(under(x + a * H, y - b * H))) k++; box.classList.toggle("faint", k > 0);
      /* after a while, or sooner when she is over something, she walks back to her place */
      if (atHome || Math.hypot(tx - x, ty - y) > 3 || agent && !agent.hidden || performance.now() < hiUntil) rest = 0; else if ((rest += k > 2 ? 4 : 1) > 40) { go(home(), low()); atHome = true; } };
    setInterval(clear, 350);

    addEventListener("click", e => {
      if (box.hidden || e.defaultPrevented || !e.isTrusted && !window.girlTest || e.target.closest(".girl, .agent, dialog, .veil, .dock, header, .cloud") || root.classList.contains("spread") || String(getSelection()) || solid(e.target) || e.target.closest("[role], [tabindex], details, .marks, .deck")) return;
      go(e.clientX, e.clientY + H * .1);
    });
    hit.onclick = e => {
      /* a link under her keeps its press */
      const below = under(e.clientX, e.clientY)?.closest("a, button, input, select, textarea, summary, label");
      if (e.detail && box.classList.contains("faint") && below) { below.focus({ preventScroll: true }); below.click(); return; }
      tx = x; ty = y; greet(chat);
    };
    const back = document.querySelector(".girl-back"), hide = () => { box.hidden = true; back.hidden = false; on = false; };
    box.querySelector(".girl-off").onclick = () => { hide(); put("tpk-girl", "off"); };
    back.onclick = () => { back.hidden = true; box.hidden = false; on = true; put("tpk-girl", "met"); atHome = false; y = ty = low(); x = innerWidth + H * .5; tx = home(); last = performance.now(); after = () => { atHome = true; greet(); }; wake(); };
    addEventListener("pointermove", e => { if (e.pointerType === "mouse") gaze = [clamp((e.clientX - x) / innerWidth * 1.6, -1, 1), clamp((e.clientY - (y - H * 1.45)) / innerHeight * 1.4, -.7, .8)]; }, { passive: true });
    addEventListener("resize", () => { const r = innerWidth ? x / innerWidth : 1; set(); atHome = true; x = tx = home(); y = ty = low(); });
    /* when the chat is open she stands beside it */
    if (agent) new MutationObserver(() => { if (agent.hidden) { go(home(), low()); atHome = true; } else if (innerWidth <= 760) { box.classList.add("away"); return; } else go(agent.offsetLeft - H * .5, low()); box.classList.remove("away"); }).observe(agent, { attributes: true, attributeFilter: ["hidden"] });
    document.addEventListener("visibilitychange", () => { last = performance.now(); wake(); });
    E.gl.canvas.addEventListener("webglcontextlost", () => { box.remove(); on = false; });
    E.ready.then(() => { if (get("tpk-girl") === "off") { set(); hide(); } else box.hidden = false; set(); y = ty = low(); tx = home(); if (get("tpk-girl") === "met" || calm) x = tx; else { x = innerWidth + H * .5; put("tpk-girl", "met"); after = () => greet(); } last = performance.now(); wake(); window.girl = { go, greet, box, at: () => [x, y, H] }; }, () => box.remove());
  };

  if (window.girlLab) return;
  /* hidden, she stays away on the next pages of this visit, with a small button to call her. A refresh or a new visit brings her back */
  if (get("tpk-girl") === "off" && performance.getEntriesByType("navigation")[0]?.type === "reload") put("tpk-girl", "met");
  const load = () => { const s = document.createElement("script"); s.src = "js/girl-data.js"; s.onload = () => start(window.GIRL); document.body.append(s); };
  const soon = () => setTimeout(() => (window.requestIdleCallback || setTimeout)(load), 1500);
  if (document.readyState === "complete") soon(); else addEventListener("load", soon);
})();
