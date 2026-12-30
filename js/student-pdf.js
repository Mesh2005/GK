/* Makes one PDF from a filled-in form: a first page with the logo and the details, then one page for each photo.
   Each page is drawn as a picture, so names in any script look right. Nothing leaves the browser here.
   studentPdf({ title, rows: [[label, value]], photos: [{ box, file }] }) gives a File */
const loadPicture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const photoOf = async file => { const u = URL.createObjectURL(file); try { return await loadPicture(u); } finally { URL.revokeObjectURL(u); } };
const jpegOf = (canvas, quality) => new Promise((ok, no) => canvas.toBlob(b => b ? ok(b) : no(new Error("no picture")), "image/jpeg", quality));
const sheetOf = (w, h) => { const c = document.createElement("canvas"), x = Object.assign(c, { width: w, height: h }).getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.textBaseline = "top"; x.imageSmoothingQuality = "high"; return [c, x]; };

/* a photo made smaller, for when all files together are too large for one email */
const lighterPhoto = async (file, side) => {
  const i = await photoOf(file), k = Math.min(1, side / Math.max(i.naturalWidth, i.naturalHeight)), [c, x] = sheetOf(Math.round(i.naturalWidth * k), Math.round(i.naturalHeight * k));
  x.drawImage(i, 0, 0, c.width, c.height);
  const b = await jpegOf(c, .8);
  return b.size < file.size ? new File([b], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
};

const studentPdf = async ({ title, rows, photos, name }) => {
  const SHORT = 1654, LONG = 2339, EDGE = 130, font = (weight, size) => `${weight} ${size}px Satoshi, Arial, sans-serif`, pages = [];
  await Promise.all([500, 700].map(w => document.fonts.load(font(w, 40)))).catch(() => {});
  const logo = await loadPicture("assets/img/logo-clear.webp").catch(() => null);
  const cut = (x, value, width) => {
    const lines = [""];
    for (const word of String(value).split(/(?<=[\s,])/)) {
      if (lines[lines.length - 1] && x.measureText(lines[lines.length - 1] + word.trimEnd()).width > width) lines.push("");
      for (const letter of word) {
        if (x.measureText(lines[lines.length - 1] + letter).width > width && letter.trim()) lines.push("");
        lines[lines.length - 1] += letter;
      }
    }
    return lines.map(l => l.trim());
  };
  const add = async c => pages.push({ w: c.width, h: c.height, data: new Uint8Array(await (await jpegOf(c, .88)).arrayBuffer()) });

  /* the details */
  {
    const [c, x] = sheetOf(SHORT, LONG);
    if (logo) x.drawImage(logo, EDGE, 120, 430, 430 * logo.naturalHeight / logo.naturalWidth);
    x.fillStyle = "#0b3d2e"; x.font = font(700, 96); x.fillText(title, EDGE, 420);
    const band = x.createLinearGradient(EDGE, 0, SHORT - EDGE, 0); band.addColorStop(0, "#0a4431"); band.addColorStop(1, "#1747d1");
    x.fillStyle = band; x.fillRect(EDGE, 560, SHORT - EDGE * 2, 10);
    let y = 630;
    for (const [label, value] of rows) {
      x.font = font(700, 42); const lines = cut(x, value, SHORT - EDGE * 2 - 520), names = (x.font = font(500, 38), cut(x, label, 470));
      x.fillStyle = "#4b635b"; names.forEach((l, i) => x.fillText(l, EDGE, y + 3 + i * 56));
      x.fillStyle = "#06281f"; x.font = font(700, 42); lines.forEach((l, i) => x.fillText(l, EDGE + 520, y + i * 56));
      y += Math.max(lines.length, names.length) * 56 + 34;
      x.fillStyle = "#d3dedb"; x.fillRect(EDGE, y, SHORT - EDGE * 2, 2); y += 36;
    }
    await add(c);
  }
  /* the photos, one on each page. A wide photo gets a wide page */
  for (const { box, file } of photos) {
    const i = await photoOf(file).catch(() => null);
    if (!i) continue;
    const wide = i.naturalWidth > i.naturalHeight, [c, x] = sheetOf(wide ? LONG : SHORT, wide ? SHORT : LONG), top = 230;
    x.fillStyle = "#0b3d2e"; x.font = font(700, 52); x.fillText(box, 90, 80);
    x.fillStyle = "#4b635b"; x.font = font(500, 36); x.fillText(cut(x, name, c.width - 700)[0], 90, 148);
    if (logo) x.drawImage(logo, c.width - 90 - 260, 70, 260, 260 * logo.naturalHeight / logo.naturalWidth);
    const k = Math.min((c.width - 180) / i.naturalWidth, (c.height - top - 90) / i.naturalHeight, 3), w = i.naturalWidth * k, h = i.naturalHeight * k;
    x.drawImage(i, (c.width - w) / 2, top + (c.height - top - 90 - h) / 2, w, h);
    await add(c);
  }

  /* the file itself */
  const out = [], places = [], enc = new TextEncoder(); let size = 0;
  const put = v => { const b = typeof v === "string" ? enc.encode(v) : v; out.push(b); size += b.length; };
  const thing = (n, ...parts) => { places[n] = size; put(`${n} 0 obj\n`); parts.forEach(put); put("\nendobj\n"); };
  put("%PDF-1.4\n"); put(new Uint8Array([37, 226, 227, 207, 211, 10]));
  thing(1, "<< /Type /Catalog /Pages 2 0 R >>");
  thing(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] >>`);
  pages.forEach((p, i) => {
    const n = 3 + i * 3, W = p.w > p.h ? 842 : 595, H = p.w > p.h ? 595 : 842, draw = `q ${W} 0 0 ${H} 0 0 cm /P Do Q`;
    thing(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /P ${n + 1} 0 R >> >> /Contents ${n + 2} 0 R >>`);
    thing(n + 1, `<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.data.length} >>\nstream\n`, p.data, "\nendstream");
    thing(n + 2, `<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`);
  });
  const start = size, all = places.length;
  put(`xref\n0 ${all}\n0000000000 65535 f \n${places.slice(1).map(p => `${String(p).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<< /Size ${all} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`);
  return new File(out, `${title} - ${name.replace(/[\\/:*?"<>|]/g, " ")}.pdf`, { type: "application/pdf" });
};
