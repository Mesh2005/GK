/* The detailed map on the Study in India page. The lines come from js/india-map.js.
   A name is [text, longitude, latitude, smallest width of the map in pixels at which it is shown, where the text starts] */
$$("#india-map").forEach(box => {
  const at = INDIA_AT, [W, H] = INDIA_SIZE, home = at(79.86, 6.93), n1 = v => v.toFixed(1);
  const CAPITALS = { "Andhra Pradesh": "Amaravati", "Arunachal Pradesh": "Itanagar", Assam: "Dispur", Bihar: "Patna", Chhattisgarh: "Raipur", Goa: "Panaji", Gujarat: "Gandhinagar", Haryana: "Chandigarh", "Himachal Pradesh": "Shimla", "Jammu and Kashmir": "Srinagar and Jammu", Jharkhand: "Ranchi", Karnataka: "Bengaluru", Kerala: "Thiruvananthapuram", Ladakh: "Leh", "Madhya Pradesh": "Bhopal", Maharashtra: "Mumbai", Manipur: "Imphal", Meghalaya: "Shillong", Mizoram: "Aizawl", Nagaland: "Kohima", Odisha: "Bhubaneswar", Punjab: "Chandigarh", Rajasthan: "Jaipur", Sikkim: "Gangtok", "Tamil Nadu": "Chennai", Telangana: "Hyderabad", Tripura: "Agartala", "Uttar Pradesh": "Lucknow", Uttarakhand: "Dehradun", "West Bengal": "Kolkata", "Andaman and Nicobar": "Sri Vijaya Puram", Lakshadweep: "Kavaratti", Puducherry: "Puducherry", "Dadra and Nagar Haveli and Daman and Diu": "Daman" };
  const STATES = [["Rajasthan", 73.4, 26.7, 0], ["Gujarat", 71.6, 22.5, 0], ["Maharashtra", 76.2, 19.7, 0], ["Madhya Pradesh", 79, 24.15, 0], ["Uttar Pradesh", 80.4, 27.35, 0], ["Karnataka", 76, 15.2, 440], ["Tamil Nadu", 78.3, 10.9, 0], ["Andhra Pradesh", 79.3, 14.9, 440], ["Telangana", 79.2, 18.35, 440], ["Odisha", 84.1, 20.75, 0], ["Chhattisgarh", 82.1, 21.9, 520], ["Jharkhand", 85.3, 23.75, 440], ["Bihar", 85.7, 26.2, 440], ["West Bengal", 88, 23.35, 520], ["Ladakh", 77.6, 34.75, 0], ["Jammu and|Kashmir", 74.9, 33.95, 440], ["Himachal|Pradesh", 77.3, 32.05, 520], ["Punjab", 75.3, 30.9, 440], ["Haryana", 76.1, 29.35, 560], ["Uttarakhand", 79.35, 30.1, 520], ["Assam", 93.4, 26.6, 440], ["Arunachal|Pradesh", 94.7, 28.45, 440], ["Meghalaya", 91.3, 25.52, 560], ["Sikkim", 88.5, 28.4, 440], ["Nagaland", 95.35, 25.85, 440, "start"], ["Manipur", 94.85, 24.5, 440, "start"], ["Mizoram", 93.6, 22.95, 440, "start"], ["Tripura", 91.7, 22.55, 440], ["Kerala", 75.7, 9.75, 0, "end"], ["Goa", 73.1, 15.2, 440, "end"], ["Puducherry", 80, 11.75, 520, "start"], ["Daman and Diu", 70.9, 20.05, 560], ["Lakshadweep", 72.7, 9.3, 440, "end"], ["Andaman|and Nicobar", 93.1, 9.6, 0, "start"]];
  const CITIES = [["New Delhi", 77.21, 28.61, 0], ["Kolkata", 88.36, 22.57, 0, "end"], ["Chennai", 80.27, 13.08, 0], ["Hyderabad", 78.49, 17.39, 0], ["Ahmedabad", 72.57, 23.02, 440], ["Jaipur", 75.79, 26.91, 440], ["Lucknow", 80.95, 26.85, 440], ["Pune", 73.86, 18.52, 440], ["Nagpur", 79.09, 21.15, 440], ["Bhopal", 77.41, 23.26, 520], ["Patna", 85.14, 25.59, 520], ["Guwahati", 91.74, 26.14, 520, "end"], ["Bhubaneswar", 85.82, 20.3, 520], ["Visakhapatnam", 83.22, 17.69, 520], ["Kochi", 76.27, 9.93, 440], ["Srinagar", 74.8, 34.08, 9999], ["Chandigarh", 76.78, 30.73, 520]];
  /* the universities of the page, by the place where they are */
  const PLACES = [["Mumbai", "Maharashtra", 72.88, 19.08, "end", [1, 3, 4, 5]], ["Bengaluru", "Karnataka", 77.59, 12.97, "middle", [2, 7]], ["B.G. Nagara", "Karnataka", 76.73, 12.96, "end", [0]], ["Gurugram", "near Delhi", 77.03, 28.46, "end", [6]]];
  const books = BOOKS.filter(b => b.place === "India"), full = s => s.replace(/\|/g, " ");
  const text = (s, x, y, start = "middle") => { const l = s.split("|"); return `<text text-anchor="${start}">${l.map((t, i) => `<tspan x="${n1(x)}" y="${n1(y)}" dy="${.35 + (i - (l.length - 1) / 2) * 1.12}em">${t}</tspan>`).join("")}</text>`; };
  const way = p => { const [x0, y0] = home, [x1, y1] = p, d = Math.hypot(x1 - x0, y1 - y0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2; return `M${n1(x0)} ${n1(y0)}Q${n1(mx + (y1 - y0) * .26)} ${n1(my - (x1 - x0) * .26 - d * .06)} ${n1(x1)} ${n1(y1)}`; };
  const near = PLACES.map(p => p[1]);
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of India with its states and main cities, and Sri Lanka to the south. Universities: ${PLACES.map(p => p[0]).join(", ")}.">
    <g class="soil">${Object.entries(INDIA_LAND).map(([n, d]) => `<path d="${d}" data-name="${n}"${n === "Sri Lanka" ? ' class="lanka"' : near.includes(n) || n === "Haryana" ? ' class="has"' : ""}/>`).join("")}</g>
    <g class="names">${STATES.map(([s, x, y, min, a]) => `<g data-min="${min}">${text(s, ...at(x, y), a)}</g>`).join("")}</g>
    <g class="towns">${CITIES.map(([s, x, y, min, a = "start"]) => { const p = at(x, y); return `<g data-min="${min}"><circle cx="${n1(p[0])}" cy="${n1(p[1])}"/><g class="${a}">${text(s, ...p, a)}</g></g>`; }).join("")}</g>
    <path class="flight" pathLength="1"/><g class="lankan"><circle cx="${n1(home[0])}" cy="${n1(home[1])}"/><g class="start">${text("Sri Lanka", ...at(82.05, 7.4), "start")}</g></g>
    ${PLACES.map(([s, , x, y, a], i) => { const p = at(x, y); return `<g class="stop" data-i="${i}"><circle class="ring" cx="${n1(p[0])}" cy="${n1(p[1])}"/><circle class="pin" cx="${n1(p[0])}" cy="${n1(p[1])}"/><g class="${a}">${text(s, ...p, a)}</g></g>`; }).join("")}
    <circle class="plane"/></svg><p class="which" aria-live="polite"></p>`;
  const svg = $("svg", box), flight = $(".flight", box), plane = $(".plane", box), which = $(".which", box), stops = $$(".stop", box);
  const list = $("#india-list");
  list.innerHTML = PLACES.map(([s, state, , , , who], i) => `<li data-i="${i}"><h3>${s}<small>${state}</small></h3>${who.map(k => `<button data-k="${k}">${books[k].name.replace(/, (Mumbai|Bengaluru|Delhi)$/, "")}</button>`).join("")}</li>`).join("");
  const rows = $$("li", list);
  let now = -1, held = false, t0 = 0, seen = false, raf = 0;
  const pick = i => {
    if (i === now) return;
    now = i; const p = PLACES[i]; stops.forEach((s, k) => s.classList.toggle("on", k === i)); rows.forEach((r, k) => r.classList.toggle("on", k === i));
    flight.setAttribute("d", way(at(p[2], p[3]))); flight.style.animation = "none"; void flight.getBoundingClientRect(); flight.style.animation = ""; t0 = performance.now();
  };
  const fit = () => { const w = box.clientWidth; if (!w) return; svg.style.setProperty("--u", W / w); $$("[data-min]", svg).forEach(g => { g.style.display = w < +g.dataset.min ? "none" : ""; }); };
  new ResizeObserver(fit).observe(box); fit(); pick(0);
  /* a small light flies along the line, and every few seconds the next place is shown */
  const fly = t => {
    raf = 0; if (!seen || calm) return;
    const u = ((t - t0) / 2400) % 1, q = flight.getPointAtLength(flight.getTotalLength() * u);
    plane.setAttribute("cx", q.x); plane.setAttribute("cy", q.y); plane.style.opacity = t - t0 > 900 ? 1 : 0;
    if (!held && t - t0 > 4800) pick((now + 1) % PLACES.length);
    raf = requestAnimationFrame(fly);
  };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(fly); }).observe(box);
  const hold = (x, i) => { x.addEventListener("pointerenter", () => { held = true; pick(i); }); x.addEventListener("pointerleave", () => { held = false; t0 = performance.now() - 1200; }); };
  rows.forEach(hold); stops.forEach(hold);
  const open = k => { const spine = $$('.shelf[data-place="India"] .spine')[k]; if (!spine) return; if (spine.getAttribute("aria-expanded") !== "true") spine.click(); $("#books").scrollIntoView({ behavior: calm ? "auto" : "smooth" }); };
  $$("button", list).forEach(b => { b.onclick = () => open(+b.dataset.k); b.onfocus = () => { held = true; pick(+b.closest("li").dataset.i); }; b.onblur = () => { held = false; }; });
  stops.forEach((s, i) => { s.onclick = () => { pick(i); rows[i].scrollIntoView({ block: "nearest", behavior: "smooth" }); }; });
  /* the state under the mouse or finger tells its name and capital */
  const say = p => { $$(".soil .lit", box).forEach(x => x.classList.remove("lit")); const n = p?.dataset.name; which.textContent = !n ? "" : CAPITALS[n] ? `${n}. Capital: ${CAPITALS[n]}` : n; p?.classList.add("lit"); };
  $$(".soil path", box).forEach(p => { p.onpointerenter = () => say(p); p.onclick = () => say(p); });
  svg.onpointerleave = e => { if (e.pointerType !== "touch") say(null); };
});
