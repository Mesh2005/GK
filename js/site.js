const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const calm = document.documentElement.classList.contains("calm");
const page = document.body.dataset.page;
const query = new URLSearchParams(location.search);
/* Tells Google the one right address of a page that is made from its link, such as a course or a country */
const mainAddress = url => document.head.append(Object.assign(document.createElement("link"), { rel: "canonical", href: `https://tpkacademy.com/${url}` }));
/* The pages of the TPK Academy: tpk-courses.html?program=… has the courses of a category, and &course=… is one course */
const slug = c => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), academyUrl = (g, c) => `tpk-courses.html?program=${g.id}${c ? `&course=${slug(c)}` : ""}`;
/* a category and a course by their names in the address. "uk-diplomas-pmp-fidic" was a category before. The two without a price have only the pages of their courses */
const placeOf = (id, name) => { const old = id === "uk-diplomas-pmp-fidic", all = PROGRAMS.groups, g = old ? all.find(g => g.list.some(c => c.price && slug(c) === name)) : all.find(g => g.id === id), c = g && name ? g.list.find(c => slug(c) === name) : undefined; return g && !g.price && !c ? [] : [g, c]; };
/* the older addresses, tpk-academy.html#category/course */
if (page === "tpk-academy.html") {
  const old = () => { const [id, name] = location.hash.slice(1).split("/"), [g, c] = placeOf(id, name); if (g) location.replace(academyUrl(g, c)); };
  old(); addEventListener("hashchange", old);
}

/* Every photo has lighter copies (name-500.webp and so on). The browser picks the one that fits the screen.
   A photo that is not in this list is simply loaded as it is, so give a new photo a new file name. */
const COPIES = {"crest":[[240,240],[480,480],[900,900]],"logo":[[360,360],[700,700]],"abeysinghe":[[300,300],[700,522]],"chandrarajan":[[300,300],[700,700]],"kalaielan":[[300,300],[700,700]],"mathuja":[[300,300],[700,700]],"sankalpana":[[300,300],[700,700]],"wijesinghe":[[300,300],[700,700]]};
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

/* The menu, shared by every page: flat icons that fly out of the Menu button, each with the name of its page */
const LINES = {
  phone: "M5 3.500h4l1.700 4.500-2.300 1.700a12 12 0 0 0 5.900 5.900L16 13.300l4.500 1.700v4c0 1-.7 1.500-1.500 1.500C10.500 20.500 3.500 13.500 3.500 5c0-.8.5-1.500 1.500-1.500Z"
};
const line = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${LINES[name]}"/></svg>`;
/* flat icons in two colours: class a is the main colour, b the second one, l a thin line in the colour of the tile */
const ICONS = {
  Home: '<path class="b" d="M21.500 5h4v6.500l-4-3.400Z"/><path class="a" d="M14.700 4.300a2 2 0 0 1 2.600 0l11.200 9.600c.9.800.4 2.100-.8 2.100H26v10.500a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V16H4.300c-1.200 0-1.700-1.300-.8-2.100Z"/><path class="b" d="M13 28.500V21a3 3 0 0 1 6 0v7.500Z"/>',
  "TPK Academy": '<path class="a" d="M14.900 3.600a2.300 2.300 0 0 1 2.200 0l11 5.900c.6.300.9.800.9 1.400V13H3v-2.100c0-.6.3-1.100.9-1.400Z"/><path class="b" d="M6 15h4v8.500H6ZM14 15h4v8.500h-4ZM22 15h4v8.500h-4Z"/><path class="a" d="M4.500 25.500h23A1.500 1.500 0 0 1 29 27v1.500H3V27a1.500 1.500 0 0 1 1.500-1.500Z"/>',
  "Study in India": '<path class="a" d="M16 2.500c.5 1.700 1.100 2.500 2.600 3.900 2.500 2.200 4.100 4 4.100 6.600 0 1.500-.5 2.700-1.400 3.700H10.700c-.9-1-1.400-2.200-1.400-3.700 0-2.600 1.600-4.400 4.100-6.600 1.500-1.400 2.100-2.200 2.600-3.900Z"/><path class="a" d="M7.500 18h17v8.500H20V24.500a4 4 0 0 0-8 0v2H7.500Z"/><path class="b" d="M2 12.500 4 9l2 3.500v14H2ZM26 12.500 28 9l2 3.500v14h-4Z"/><path class="a" d="M2 28h28v1.700H2Z"/>',
  "Study MBBS": '<path class="a" d="M11.500 8V6A3 3 0 0 1 14.500 3h3a3 3 0 0 1 3 3v2h-2.300V6.200a.9.900 0 0 0-.9-.9h-2.600a.9.900 0 0 0-.9.900V8Z"/><rect class="a" x="2.500" y="8" width="27" height="20.500" rx="4"/><path class="b" d="M13.900 11.800h4.200v4.300h4.300v4.200h-4.300v4.300h-4.200v-4.300H9.600v-4.200h4.300Z"/>',
  "IELTS Training": '<path class="a" d="M16 3.500A12.800 12.800 0 0 0 3.200 16.300V21h3.600v-4.700a9.200 9.200 0 0 1 18.400 0V21h3.600v-4.700A12.800 12.800 0 0 0 16 3.500Z"/><rect class="b" x="2.500" y="17.500" width="7.500" height="11.500" rx="3"/><rect class="b" x="22" y="17.500" width="7.500" height="11.500" rx="3"/>',
  "Study Abroad": '<circle class="a" cx="14.500" cy="17.500" r="11.500"/><path class="l" d="M3 17.500h23M14.500 6c-6.500 7-6.500 16 0 23M14.500 6c6.500 7 6.500 16 0 23"/><path class="t" d="M23.500 1.500a6.500 6.500 0 0 1 6.500 6.500c0 4.500-6.500 10-6.500 10S17 12.500 17 8a6.500 6.500 0 0 1 6.500-6.500Z"/><path class="b" d="M23.500 3a5 5 0 0 1 5 5c0 3.500-5 8-5 8s-5-4.500-5-8a5 5 0 0 1 5-5Z"/><circle class="w" cx="23.500" cy="8" r="1.900"/>',
  About: '<path class="b" d="M9.500 18 7.300 29.300 16 25.500l8.700 3.800L22.500 18Z"/><circle class="a" cx="16" cy="12.500" r="9.500"/><path class="w" d="m16 6.700 1.800 3.700 4 .5-3 2.800.8 4-3.600-2-3.600 2 .8-4-3-2.800 4-.5Z"/>',
  Staff: '<circle class="b" cx="22.500" cy="11" r="4.500"/><path class="b" d="M20.500 27.500H28a2 2 0 0 0 2-2.200c-.5-4.800-3.200-7.800-7.500-7.800-1.500 0-2.800.4-3.900 1Z"/><circle class="t" cx="12" cy="10" r="7"/><path class="t" d="M0 28.500C0 21 4.500 16 12 16s12 5 12 12.500Z"/><circle class="a" cx="12" cy="10" r="5.500"/><path class="a" d="M4 27.500a2 2 0 0 1-2-2.300C2.700 20.300 6.400 17.500 12 17.500s9.300 2.800 10 7.700a2 2 0 0 1-2 2.300Z"/>',
  Contact: '<path class="b" d="M14 12h12.500a3.500 3.500 0 0 1 3.500 3.500v6a3.500 3.500 0 0 1-3 3.500v4.500L21.500 25H14a3.500 3.500 0 0 1-3.500-3.500v-6A3.500 3.500 0 0 1 14 12Z"/><path class="t" d="M6 2h13.500a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-6L5.500 25.500V19A5 5 0 0 1 1 14V7a5 5 0 0 1 5-5Z"/><path class="a" d="M6 3.500h13.500A3.500 3.500 0 0 1 23 7v7a3.500 3.500 0 0 1-3.500 3.500H13L7 22.500v-5H6A3.500 3.500 0 0 1 2.500 14V7A3.500 3.500 0 0 1 6 3.500Z"/><path class="w" d="M7 9.200a1.500 1.500 0 1 1 0 2.600 1.500 1.500 0 0 1 0-2.600ZM12 9.200a1.500 1.500 0 1 1 0 2.600 1.500 1.500 0 0 1 0-2.600ZM17 9.200a1.500 1.500 0 1 1 0 2.600 1.500 1.500 0 0 1 0-2.600Z"/>',
  Apply: '<path class="a" d="M7.500 3h10.300a2 2 0 0 1 1.400.6l5.200 5.200c.4.400.6.900.6 1.400V26.500a2.500 2.500 0 0 1-2.500 2.500h-15A2.500 2.500 0 0 1 5 26.500v-21A2.500 2.500 0 0 1 7.500 3Z"/><path class="l" d="M9.500 11h7M9.500 16h6"/><path class="t" d="m25.500 11.500 5.500 5.500L19.500 28.500l-7.500 2 2-7.500Z"/><path class="b" d="m25.700 13.700 3.100 3.100a1 1 0 0 1 0 1.400l-9.700 9.700-4.600 1.100 1.100-4.600 9.700-9.700a.3.300 0 0 1 .4-1Z"/>'
};
const icon = name => `<svg class="flat" viewBox="0 0 32 32" aria-hidden="true">${ICONS[name]}</svg>`;
/* the countries belong to the Study Abroad icon */
const ITEMS = PAGES.filter(p => !p.inside && !p.quiet);
const itemOf = file => { const p = PAGES.find(p => p.page === (file === "tpk-courses.html" ? "tpk-academy.html" : file === "india-form.html" ? "study-in-india.html" : file === "abroad-form.html" ? "study-abroad.html" : file)); return p && (p.inside ? ITEMS.find(x => x.name === "Study Abroad") : p); };
const here = p => p === itemOf(page);
/* The client's logo as sharp shapes. `draw`: a line of light draws TPK, then colour fills it. `glass`: clear letters with the blue and
   green wave moving inside. `both`: glass letters that draw themselves */
const TPK = ["M26.500 1.500H401V49.700L194 48.600V223.500H129.500V48.600H26.500Z", "M221 78H281.500V118.800H396C420 118.800 428 108 428 88V2C462 6.500 489.500 18 489.500 71C489.500 152 470 167 400 167H281.500V223.500H221Z", "M428 192.800C455 190.500 474 184.500 489.500 172V223.500H428Z", "M516.500 86H535L627 0H719.500L591 110.800L729.500 223.500H638L535 135H511.500C515 120 516.500 105 516.500 86Z"],
  NAME = "M6.2 227.5L7.5 226.8L8.5 226.8L47.5 226.8L49.5 226.9L50.5 227.6L50.9 229.5L50.9 238.5L50.5 240.1L49.5 241.1L48.5 241.2L47.2 240.5L44.9 233.5L44.5 232.5L43.5 231.5L42.5 231.3L34.5 231.2L33.3 231.5L32.5 232.5L32.4 272.5L32.6 274.5L33.5 275.7L37.2 276.5L39.5 277.5L39.8 278.5L39.6 279.5L38.5 280.3L18.5 280.4L17.5 280.1L17.0 279.5L16.7 278.5L17.0 277.5L17.5 277.1L19.5 276.4L22.5 275.9L23.1 275.5L23.7 274.5L23.7 232.5L22.5 231.3L14.5 231.3L13.1 231.5L12.0 232.5L9.5 240.0L8.5 241.1L7.5 241.2L6.5 240.8L5.8 239.5L5.7 229.5L5.8 228.5ZM55.0 227.5L55.5 227.1L56.5 226.8L71.5 226.8L74.5 226.9L75.7 227.5L76.1 228.5L76.0 229.5L75.5 230.1L70.8 231.5L69.9 232.5L69.7 233.5L69.7 248.5L70.0 249.5L70.5 249.9L73.5 250.1L91.5 250.0L92.5 249.8L92.8 249.5L93.0 247.5L93.0 234.5L92.8 232.5L91.5 231.3L87.5 230.3L86.5 229.6L86.3 228.5L86.8 227.5L87.5 227.0L89.5 226.8L105.5 226.8L106.5 226.9L107.6 227.5L108.1 228.5L108.1 229.5L107.5 230.2L102.7 231.5L101.8 232.5L101.7 233.5L101.7 274.5L102.5 275.6L107.5 277.1L107.9 277.5L108.2 278.5L107.9 279.5L107.5 279.9L106.5 280.3L104.5 280.4L88.5 280.4L87.5 280.1L86.8 279.5L86.4 278.5L86.7 277.5L88.9 276.5L91.5 275.9L92.2 275.5L92.9 274.5L93.0 256.5L92.5 255.4L90.5 255.0L71.5 255.0L70.1 255.5L69.7 256.5L69.6 257.5L69.8 274.5L70.5 275.6L71.5 276.0L74.5 276.7L75.8 277.5L76.1 278.5L76.0 279.5L75.5 280.0L73.5 280.4L57.5 280.4L55.5 280.1L54.7 279.5L54.3 278.5L54.6 277.5L56.7 276.5L59.5 276.0L60.5 275.2L60.9 274.5L60.9 273.5L60.9 233.5L60.8 232.5L59.8 231.5L55.5 230.3L54.5 229.7L54.4 228.5ZM112.7 227.5L113.5 227.0L114.5 226.8L148.5 226.8L150.5 227.0L151.5 228.0L151.8 229.5L151.7 238.5L151.5 239.5L150.7 240.5L149.5 240.8L148.5 240.6L147.7 239.5L145.5 233.1L145.2 232.5L144.2 231.5L142.5 231.3L129.5 231.3L128.5 231.3L127.5 232.1L127.2 233.5L127.2 248.5L127.5 249.5L128.5 250.0L129.5 250.0L137.5 250.0L138.5 249.8L139.4 248.5L141.3 243.5L142.5 242.9L143.5 243.0L144.3 243.5L144.8 244.5L144.8 259.5L144.5 261.2L143.5 262.2L142.5 262.4L141.5 262.0L140.7 260.5L139.7 257.5L138.7 255.5L137.5 255.0L128.5 255.1L127.5 255.6L127.2 256.5L127.2 258.5L127.2 273.5L127.2 274.5L127.8 275.5L128.5 275.8L129.5 275.9L145.5 275.9L147.5 275.7L148.5 274.5L149.0 273.5L150.8 266.5L151.5 265.5L152.5 265.3L153.5 265.4L154.5 266.3L154.9 267.5L154.9 277.5L154.5 279.7L153.5 280.3L152.5 280.4L115.5 280.4L113.5 280.3L112.3 279.5L111.9 278.5L112.2 277.5L114.5 276.5L117.5 275.7L118.4 274.5L118.5 273.5L118.5 233.5L118.3 232.5L117.5 231.5L112.5 230.1L112.0 229.5L112.0 228.5ZM181.2 227.5L182.5 226.9L184.5 226.8L201.5 226.8L207.5 227.4L210.5 228.2L215.5 230.9L217.9 233.5L219.9 237.5L220.2 241.5L219.9 245.5L218.6 249.5L216.8 252.5L213.5 255.7L211.5 256.9L208.5 258.2L205.5 259.0L202.5 259.1L200.5 259.0L197.5 258.0L196.5 258.0L195.9 258.5L195.8 259.5L195.8 268.5L196.0 274.5L196.5 275.4L197.5 276.0L199.5 276.2L202.5 277.2L203.0 278.5L202.5 279.7L201.5 280.3L200.5 280.4L182.5 280.3L181.5 280.1L180.8 279.5L180.4 278.5L180.7 277.5L181.5 277.0L183.5 276.3L185.5 276.0L186.4 275.5L186.9 274.5L187.0 273.5L187.0 233.5L186.9 232.5L186.0 231.5L181.5 230.3L180.5 229.5L180.5 228.5ZM197.5 231.4L196.5 231.8L196.0 232.5L195.9 233.5L196.0 252.5L196.5 253.3L197.5 253.7L202.5 254.0L205.5 253.1L207.5 251.8L208.6 250.5L209.8 248.5L210.8 245.5L210.8 240.5L209.6 236.5L207.5 234.0L206.5 233.2L204.5 232.2L200.5 231.4ZM246.0 226.5L246.5 226.2L247.5 226.2L248.5 226.6L249.1 227.5L267.3 274.5L268.5 275.7L271.5 276.9L272.2 277.5L272.5 278.5L272.3 279.5L271.5 280.2L270.5 280.4L255.5 280.4L253.5 280.1L252.8 279.5L252.4 278.5L252.7 277.5L254.9 276.5L257.5 275.9L257.9 275.5L258.0 274.5L253.5 262.4L252.5 261.4L249.5 261.1L237.5 261.2L236.5 261.5L235.3 263.5L231.5 274.5L231.7 275.5L232.5 276.1L234.5 276.5L236.7 277.5L237.0 278.5L236.5 279.9L235.5 280.3L234.5 280.4L222.5 280.4L221.5 280.1L221.0 279.5L220.7 278.5L220.9 277.5L221.5 277.0L225.0 275.5L225.9 274.5L226.5 273.2L240.5 236.5L245.0 227.5ZM244.5 241.1L243.5 242.3L242.2 245.5L239.3 253.5L238.9 255.5L239.5 256.4L240.0 256.5L245.5 256.6L249.5 256.5L250.5 255.5L249.6 252.5L245.5 242.1ZM298.3 225.5L300.5 225.5L307.5 226.5L311.5 227.3L314.5 228.2L315.5 228.7L316.3 229.5L316.5 230.5L316.5 239.5L316.2 241.5L315.5 242.2L314.5 242.5L313.5 242.3L312.5 241.5L310.7 236.5L309.5 234.5L307.5 233.3L304.5 232.1L300.5 231.2L294.5 231.1L293.5 231.3L290.9 232.5L288.3 234.5L286.0 237.5L285.0 239.5L283.7 243.5L283.0 247.5L282.8 251.5L282.8 255.5L283.7 261.5L284.2 263.5L285.5 266.5L287.5 269.5L289.5 271.6L292.7 273.5L295.5 274.5L300.5 275.2L304.5 274.9L306.5 274.6L308.5 273.8L312.5 271.9L316.5 268.8L317.5 268.8L318.1 269.5L318.4 271.5L318.3 272.5L317.9 273.5L315.5 275.5L312.5 277.5L307.5 279.9L304.5 280.9L300.5 281.4L296.5 281.4L292.5 281.0L289.5 280.0L285.5 278.2L283.5 276.9L279.8 273.5L277.1 269.5L275.2 265.5L274.3 262.5L273.6 258.5L273.3 255.5L273.5 249.5L274.3 245.5L275.3 242.5L277.2 238.5L278.4 236.5L279.5 235.0L282.5 231.9L284.5 230.2L286.5 229.0L292.5 226.4ZM322.3 227.5L323.5 226.9L324.5 226.8L341.5 226.8L342.5 227.0L343.1 227.5L343.5 228.3L343.5 229.5L342.5 230.3L338.5 231.3L337.2 232.5L336.9 233.5L336.9 271.5L337.1 274.5L337.5 275.2L338.5 275.9L342.5 277.0L343.2 277.5L343.5 278.5L343.3 279.5L342.5 280.2L341.5 280.4L324.5 280.4L323.5 280.3L322.2 279.5L321.8 278.5L322.1 277.5L322.5 277.1L324.5 276.4L326.5 276.1L327.6 275.5L328.2 274.5L328.3 272.5L328.3 233.5L328.1 232.5L327.2 231.5L322.5 230.2L321.9 229.5L321.9 228.5ZM348.1 227.5L348.5 227.1L349.5 226.8L358.5 226.8L384.5 226.8L385.5 226.9L386.8 227.5L387.4 228.5L387.5 229.5L387.5 238.5L387.2 239.5L386.5 240.2L385.5 240.6L384.5 240.5L383.3 239.5L380.8 232.5L379.5 231.4L364.5 231.3L363.5 231.5L363.0 232.5L362.9 248.5L363.0 249.5L363.4 250.5L364.5 250.8L373.5 250.7L374.5 250.2L375.0 249.5L377.3 243.5L378.5 243.1L379.5 243.3L380.6 244.5L380.7 245.5L380.7 257.5L380.7 261.5L380.1 262.5L379.5 263.0L378.5 263.2L377.5 263.0L377.1 262.5L375.7 258.5L374.5 256.1L373.5 255.7L364.5 255.7L363.5 256.0L363.1 256.5L363.0 274.5L363.5 275.4L364.5 276.0L367.3 276.5L369.5 277.4L369.9 278.5L369.5 279.7L368.5 280.3L367.5 280.4L350.5 280.4L348.5 280.1L347.9 279.5L347.7 278.5L347.9 277.5L348.5 277.0L349.9 276.5L352.5 276.0L353.3 275.5L353.9 274.5L353.9 234.5L353.8 232.5L352.9 231.5L348.5 230.2L347.8 229.5L347.7 228.5ZM390.9 227.5L392.5 226.8L406.5 226.8L410.5 226.9L411.7 227.5L412.0 228.5L411.9 229.5L411.5 230.1L406.5 231.6L405.7 232.5L405.4 234.5L405.4 273.5L405.6 274.5L406.5 275.7L409.5 276.4L411.8 277.5L412.0 278.5L411.5 279.8L410.5 280.3L409.5 280.4L393.5 280.4L391.5 280.2L390.6 279.5L390.3 278.5L390.6 277.5L392.5 276.6L395.5 275.9L396.1 275.5L396.8 274.5L396.9 273.5L396.9 233.5L396.7 232.5L395.8 231.5L391.9 230.5L390.5 229.7L390.3 228.5ZM441.4 225.5L443.5 225.5L450.5 226.4L452.5 227.0L454.5 227.3L458.5 228.6L459.4 229.5L459.6 230.5L459.6 240.5L459.3 241.5L458.5 242.3L457.5 242.5L456.5 242.2L455.8 241.5L453.6 235.5L452.8 234.5L450.5 233.1L448.5 232.4L444.5 231.3L440.5 231.1L437.5 231.2L434.5 232.3L432.5 233.6L430.5 235.7L429.3 237.5L428.3 239.5L427.3 242.5L426.6 245.5L426.0 251.5L426.0 254.5L426.8 260.5L427.5 263.5L429.3 267.5L431.7 270.5L434.5 272.8L438.5 274.4L442.5 275.2L446.5 275.1L451.5 274.0L455.5 272.1L459.5 269.0L460.5 268.8L461.6 269.5L461.9 270.5L461.9 272.5L461.3 273.5L458.5 275.7L455.5 277.6L452.5 279.2L448.5 280.7L444.5 281.4L440.5 281.5L435.5 280.9L432.5 280.0L428.5 278.1L425.5 275.9L423.9 274.5L420.3 269.5L418.5 265.4L417.3 261.5L416.5 255.5L416.5 252.5L417.4 246.5L419.0 241.5L420.4 238.5L422.3 235.5L426.1 231.5L429.5 229.1L433.5 227.2L436.5 226.3ZM558.7 226.5L559.5 226.2L560.5 226.2L561.5 226.8L561.9 227.5L577.3 267.5L580.2 274.5L581.5 275.8L584.5 276.8L585.5 277.0L590.5 276.0L591.5 275.4L592.0 274.5L592.2 273.5L592.1 233.5L592.0 232.5L591.0 231.5L586.5 230.2L585.8 229.5L585.7 228.5L586.1 227.5L587.5 226.8L588.5 226.8L605.5 226.8L606.5 227.0L607.1 227.5L607.5 228.3L607.5 229.5L606.5 230.3L602.0 231.5L601.1 232.5L600.9 233.5L601.0 274.5L601.5 275.6L602.5 275.9L616.5 275.9L618.5 275.7L619.6 274.5L622.5 264.6L623.5 263.8L624.5 263.7L625.8 264.5L626.2 265.5L626.3 277.5L626.0 279.5L625.5 280.1L623.5 280.4L588.5 280.4L585.5 280.1L582.5 280.4L566.5 280.2L565.5 279.4L565.3 278.5L565.7 277.5L566.5 277.0L570.5 275.9L570.9 275.5L570.9 274.5L566.8 263.5L565.6 261.5L564.5 261.2L551.5 261.1L549.5 261.4L548.5 262.5L544.3 274.5L544.5 275.6L545.5 276.1L547.5 276.5L549.7 277.5L549.9 278.5L549.6 279.5L548.5 280.2L544.5 280.4L518.5 280.4L516.5 280.2L515.6 279.5L515.5 279.0L515.4 278.5L515.8 277.5L518.5 276.2L519.4 275.5L519.2 274.5L506.7 257.5L505.5 256.3L504.5 256.2L502.5 258.1L502.0 259.5L502.0 274.5L502.6 275.5L503.5 276.0L505.5 276.3L507.5 277.0L508.2 277.5L508.5 278.5L508.2 279.5L507.5 280.1L506.5 280.4L503.5 280.4L488.5 280.4L487.5 280.1L486.9 279.5L486.7 278.5L487.1 277.5L487.5 277.1L489.5 276.4L491.5 276.0L492.5 275.5L493.1 274.5L493.3 272.5L493.3 233.5L493.1 232.5L492.1 231.5L487.5 230.2L486.9 229.5L486.8 228.5L487.1 227.5L488.5 226.8L498.5 226.8L506.5 226.9L507.9 227.5L508.4 228.5L508.3 229.5L507.5 230.3L503.5 231.3L502.5 231.9L502.1 232.5L501.9 248.5L502.0 249.5L502.5 250.4L503.5 250.1L504.2 249.5L519.7 232.5L519.9 231.5L519.5 231.1L517.5 230.4L516.4 229.5L516.4 228.5L517.0 227.5L518.5 226.8L527.5 226.8L531.5 226.8L532.5 227.1L532.9 227.5L533.3 228.5L533.3 229.5L532.5 230.3L529.5 231.3L527.5 232.3L526.5 233.2L515.5 244.5L511.9 248.5L511.5 249.5L513.3 252.5L529.1 273.5L531.5 275.7L534.5 276.6L537.5 275.7L538.6 274.5L540.0 271.5L553.3 236.5L557.2 228.5ZM557.5 241.1L556.5 241.8L556.1 242.5L552.1 253.5L551.6 255.5L552.5 256.5L557.5 256.6L562.5 256.4L563.3 255.5L562.8 253.5L558.5 242.5ZM625.7 227.5L626.5 226.9L627.5 226.8L632.5 226.8L642.5 226.8L643.5 226.9L644.8 227.5L645.5 228.5L645.5 229.5L644.5 230.3L640.5 231.4L640.0 232.5L640.1 233.5L652.1 264.5L652.5 265.4L653.5 266.0L654.8 264.5L665.9 234.5L666.5 232.5L666.0 231.5L665.5 231.3L663.5 230.9L661.5 230.0L661.1 229.5L661.0 228.5L661.5 227.3L662.5 226.9L663.5 226.8L674.5 226.8L677.5 227.3L680.5 226.8L696.5 226.8L698.5 227.1L699.1 227.5L699.7 228.5L699.5 229.8L698.5 230.4L694.5 231.3L693.3 232.5L693.1 233.5L693.1 273.5L693.2 274.5L693.5 275.2L694.5 276.0L697.2 276.5L699.5 277.5L699.8 278.5L699.3 279.5L698.5 280.1L697.5 280.4L682.5 280.4L679.5 280.4L678.5 280.0L678.1 279.5L677.9 278.5L678.5 277.2L683.5 275.6L684.3 274.5L684.4 273.5L684.4 234.5L684.1 232.5L683.5 231.7L682.5 231.2L679.5 230.6L677.5 230.4L676.5 230.5L673.5 231.4L672.3 232.5L671.2 234.5L656.7 272.5L652.5 280.5L651.5 281.1L650.5 281.2L649.3 280.5L630.9 233.5L630.4 232.5L629.5 231.6L626.5 230.5L625.5 229.8L625.2 228.5ZM703.7 227.5L704.5 226.9L705.5 226.8L715.5 226.8L716.5 226.9L717.5 227.4L718.5 228.5L742.5 263.1L743.5 263.8L744.0 262.5L744.0 261.5L744.1 233.5L743.8 232.5L742.5 231.4L740.5 231.0L738.5 230.2L737.9 229.5L737.8 228.5L738.5 227.2L739.5 226.9L753.5 226.8L754.5 226.9L755.4 227.5L755.8 228.5L755.5 229.8L754.5 230.5L750.5 231.8L749.7 232.5L749.3 233.5L749.2 270.5L748.9 275.5L747.9 280.5L747.5 280.9L745.5 281.0L744.5 280.5L742.9 278.5L717.5 241.9L716.5 240.9L715.5 241.0L715.2 242.5L715.2 273.5L715.3 274.5L716.3 275.5L720.5 276.9L721.6 277.5L721.8 278.5L721.5 279.5L720.5 280.2L719.5 280.4L705.5 280.4L704.5 280.1L703.8 279.5L703.5 278.5L703.7 277.5L705.5 276.6L708.5 275.8L709.5 275.1L709.9 274.5L710.0 234.5L709.8 232.5L709.5 232.1L708.5 231.4L704.7 230.5L703.5 229.7L703.3 228.5Z",
  LINE = "M18.3 293.5L19.5 293.2L25.5 293.2L26.5 293.4L27.2 294.5L38.3 331.5L39.5 333.1L41.3 334.5L41.5 335.5L41.2 336.5L40.5 337.0L39.5 337.1L24.5 336.9L24.0 336.5L23.7 335.5L23.9 334.5L25.6 333.5L26.2 332.5L26.3 329.5L26.0 327.5L25.4 325.5L24.5 324.5L23.5 324.3L14.5 324.3L13.5 324.4L12.5 325.1L11.2 328.5L11.0 331.5L11.2 332.5L11.5 333.0L14.0 334.5L14.2 335.5L13.5 336.8L11.5 337.1L1.5 337.1L0.5 336.8L0.0 335.5L0.2 334.5L0.5 334.1L2.6 332.5L4.0 330.5L17.1 295.5ZM19.5 306.8L18.8 307.5L18.2 308.5L15.0 317.5L15.0 318.5L15.5 319.1L18.5 319.3L22.5 319.1L23.2 318.5L22.7 315.5L21.0 309.5L20.2 307.5ZM137.2 293.5L140.5 293.1L145.5 293.2L147.5 293.8L150.5 294.2L152.5 295.1L152.9 295.5L153.0 302.5L152.9 303.5L152.2 304.5L151.5 304.9L149.5 305.0L148.5 304.9L147.7 304.5L145.8 300.5L144.5 299.1L143.5 298.5L142.5 298.2L139.5 298.3L137.5 299.1L135.1 301.5L134.0 303.5L133.0 306.5L132.7 309.5L132.3 310.5L132.0 317.5L132.3 321.5L132.7 322.5L133.0 325.5L134.1 328.5L135.5 330.7L136.5 331.7L138.5 332.7L140.5 332.9L142.5 332.8L144.5 331.8L145.8 330.5L147.2 326.5L147.5 326.1L148.5 325.4L150.5 325.4L151.5 325.5L152.8 326.5L153.0 327.5L153.0 334.5L152.9 335.5L152.5 336.0L149.5 336.9L146.5 337.2L143.5 337.9L137.5 337.9L132.5 336.9L129.5 335.5L127.5 334.2L124.2 330.5L123.1 328.5L122.1 325.5L121.8 323.5L121.2 321.5L121.0 313.5L121.3 310.5L123.0 304.5L125.3 300.5L128.5 297.2L131.5 295.4L133.6 294.5ZM250.3 293.5L251.5 293.2L257.5 293.2L258.5 293.4L259.6 294.5L263.2 307.5L263.7 308.5L270.1 330.5L271.5 332.9L273.9 334.5L274.1 335.5L273.9 336.5L273.5 336.9L272.5 337.1L256.5 336.9L255.9 336.5L255.7 335.5L255.9 334.5L257.7 333.5L258.6 332.5L258.9 331.5L258.9 330.5L257.9 326.5L257.4 325.5L256.5 324.5L246.5 324.3L245.5 324.5L244.5 325.5L243.0 330.5L243.0 331.5L243.5 332.9L244.1 333.5L245.5 334.1L246.0 334.5L246.2 335.5L245.9 336.5L245.5 336.9L244.5 337.1L233.5 337.1L232.5 336.8L232.2 336.5L232.0 335.5L232.2 334.5L234.5 332.9L236.6 329.5L243.8 310.5L247.3 300.5ZM251.5 306.6L250.5 308.3L247.2 317.5L247.2 318.5L247.5 318.8L248.5 319.2L250.5 319.3L254.5 319.2L255.4 318.5L255.4 317.5L252.9 308.5L252.5 307.5ZM354.9 294.5L355.5 294.0L356.5 293.9L371.5 293.9L378.5 294.2L384.5 296.2L389.1 299.5L391.5 302.8L392.3 304.5L393.3 307.5L394.2 312.5L394.2 316.5L393.2 322.5L391.8 326.5L389.5 330.0L388.3 331.5L387.2 332.5L382.5 335.3L380.5 336.0L376.5 337.0L356.5 337.1L355.5 337.0L354.9 336.5L354.6 335.5L354.8 334.5L357.0 332.5L357.8 329.5L357.9 324.5L357.8 301.5L357.0 298.5L354.8 296.5L354.6 295.5ZM369.5 299.0L368.7 299.5L368.4 300.5L368.5 331.2L369.5 332.1L374.5 332.0L377.5 330.6L378.8 329.5L379.7 328.5L380.9 326.5L381.7 324.5L382.5 320.5L382.5 310.5L381.6 306.5L379.4 302.5L378.5 301.5L376.5 300.1L373.5 299.0ZM477.1 294.5L478.5 293.9L485.5 293.9L506.5 293.9L507.5 294.0L508.4 294.5L508.7 295.5L508.7 303.5L508.1 304.5L507.5 304.8L505.5 305.0L504.5 304.8L503.9 304.5L501.5 300.4L500.5 299.4L499.5 299.0L492.5 298.9L491.5 299.2L491.2 299.5L491.0 301.5L491.1 311.5L491.5 312.0L492.5 312.4L494.5 312.3L496.6 311.5L497.5 310.5L498.4 308.5L499.5 307.7L501.5 307.7L502.5 308.2L502.8 309.5L502.8 319.5L502.8 320.5L502.1 321.5L501.5 321.8L499.5 321.7L498.5 321.0L497.5 318.9L496.5 317.7L495.5 317.1L493.5 316.9L492.5 317.0L491.5 317.4L491.0 318.5L491.0 319.5L491.0 330.5L491.2 331.5L491.5 331.9L492.5 332.2L499.5 332.1L501.5 330.4L502.7 328.5L503.8 325.5L504.5 324.7L507.5 324.6L508.5 325.0L509.0 325.5L509.3 326.5L508.8 329.5L508.7 335.5L508.3 336.5L507.5 337.0L506.5 337.1L483.5 337.1L478.5 337.0L477.2 336.5L476.8 335.5L477.0 334.5L479.5 332.8L480.0 331.5L480.0 300.5L479.7 298.5L478.7 297.5L477.0 296.5L476.7 295.5ZM591.9 294.5L592.5 294.0L593.5 293.9L598.5 293.9L606.5 293.9L607.5 294.1L607.9 294.5L614.5 313.5L615.5 315.7L616.5 315.8L617.7 313.5L622.3 300.5L624.2 295.5L624.8 294.5L625.5 294.0L626.5 293.9L637.5 293.9L639.5 294.0L640.3 294.5L640.5 295.5L640.2 296.5L638.5 297.6L637.7 298.5L637.3 299.5L637.2 300.5L637.3 331.5L637.6 332.5L638.5 333.5L640.3 334.5L640.5 335.5L640.1 336.5L639.5 336.9L637.5 337.1L625.5 337.1L624.5 337.0L623.5 336.6L623.1 335.5L623.2 334.5L625.5 333.2L626.1 332.5L626.3 331.5L626.4 324.5L626.3 311.5L626.2 310.5L625.8 309.5L625.5 309.3L624.4 311.5L616.5 332.4L615.5 332.8L614.5 332.8L611.5 332.8L610.7 332.5L609.5 330.5L602.5 310.5L601.5 309.9L601.1 310.5L600.9 312.5L600.9 330.5L601.0 331.5L601.5 332.5L602.4 333.5L604.0 334.5L604.2 335.5L603.9 336.5L603.5 336.9L602.5 337.1L598.5 337.1L593.5 337.1L592.5 337.0L591.9 336.5L591.6 335.5L591.8 334.5L594.1 332.5L594.8 330.5L594.9 302.5L594.8 300.5L594.1 298.5L593.5 297.8L591.8 296.5L591.5 295.5ZM720.9 294.5L721.5 294.1L723.5 293.9L735.5 293.9L737.5 294.2L738.1 295.5L737.9 296.5L736.8 297.5L736.2 298.5L736.3 300.5L741.2 311.5L741.5 311.9L742.5 312.3L743.5 311.4L744.0 310.5L747.5 303.4L748.7 299.5L748.5 298.3L746.7 296.5L746.5 295.5L746.8 294.5L747.5 294.0L748.5 293.9L757.5 293.9L759.5 294.3L760.0 295.5L759.8 296.5L759.5 296.9L757.5 298.1L755.7 300.5L749.5 311.9L745.5 319.5L744.9 321.5L745.0 331.5L745.5 332.6L746.4 333.5L748.7 334.5L748.8 335.5L748.4 336.5L747.5 337.0L746.5 337.1L731.5 337.0L730.7 336.5L730.5 336.0L730.4 335.5L730.6 334.5L732.6 333.5L733.6 332.5L733.9 331.5L733.9 321.5L733.7 319.5L724.6 300.5L722.5 297.6L720.5 296.5L720.4 295.5Z";
let logos = 0;
const drawLogo = (how = SITE.logo, still = false) => {
  const id = `tpk${++logos}`, glass = how !== "draw", all = TPK.join(""), wave = (y, h, d) => `M-760 ${y}${Array.from({ length: 4 }, (_, i) => `q95 ${i % 2 ? h : -h} 190 0t190 0`).join("")}V${y + d}${Array.from({ length: 4 }, (_, i) => `q-95 ${i % 2 ? h : -h} -190 0t-190 0`).join("")}Z`;
  /* T, P and K are three glass letters with their own piece of the moving wave, so that each of them can lift */
  const LT = [TPK[0], TPK[1] + TPK[2], TPK[3]];
  return `<svg class="tpk ${how}${still ? " still" : ""}" viewBox="-10 -10 780 356" aria-hidden="true">${glass ? `<defs>${LT.map((d, i) => `<clipPath id="${id}c${i}"><path d="${d}"/></clipPath>`).join("")}<linearGradient id="${id}b" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="224"><stop class="g1"/><stop offset="1" class="g2"/></linearGradient><linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="730" y2="224"><stop class="r1"/><stop offset=".5" class="r2"/><stop offset="1" class="r3"/></linearGradient></defs>
    ${LT.map((d, i) => `<g class="lt" style="--i:${i}"><g class="shine" fill="none" stroke="#2f6bff">${[26, 16, 8].map(w => `<path d="${d}" stroke-width="${w}" stroke-opacity=".09"/>`).join("")}</g><g class="body" clip-path="url(#${id}c${i})"><rect x="-10" y="-10" width="780" height="250" fill="url(#${id}b)"/><path class="w1" d="${wave(120, 74, 70)}"/><path class="w2" d="${wave(60, 60, 46)}"/><path class="w3" d="${wave(170, 66, 40)}"/><path class="w4" d="${wave(104, 80, 9)}"/><path class="glare" d="M0-10h120L-40 240h-120Z"/><path class="sweep" d="M-160-10h170L-150 240h-170Z"/></g><path class="rim" d="${d}" fill="none" stroke="url(#${id}s)" stroke-width="5"/></g>`).join("")}` : `<path class="ink" d="${all}"/>`}
    ${how !== "glass" ? `<g class="pen">${TPK.map((d, i) => `<path style="--i:${i}" pathLength="1" d="${d}"/>`).join("")}</g>` : ""}<path class="nm" d="${NAME}"/><path class="ln" d="${LINE}"/></svg>`;
};
/* `3d`: TPK as a solid object, a stack of thin sharp slices. The name under it stays flat in front, so that its small letters are easy to read */
const solidLogo = still => {
  const box = 'viewBox="-10 -10 780 356" aria-hidden="true"', all = TPK.join(""), n = 12, id = `tpk3-${++logos}`;
  return `<span class="turn"><span class="sway"><span class="obj${still ? " still" : ""}">${Array.from({ length: n }, (_, i) => `<svg ${box} class="slice${i === n - 2 ? " lip" : ""}" style="--z:${i - n / 2}"><path d="${all}"/></svg>`).join("")}<svg ${box} class="tpk draw fore${still ? " still" : ""}" style="--z:${n / 2}"><defs><linearGradient id="${id}d" x2="1" y2="1"><stop class="t1"/><stop offset=".5" class="t2"/><stop offset="1" class="t3"/></linearGradient><clipPath id="${id}c"><path d="${all}"/></clipPath></defs><path class="face" fill="url(#${id}d)" d="${all}"/><g clip-path="url(#${id}c)"><path class="sweep" d="M-160-10h170L-150 240h-170Z"/></g><g class="pen">${TPK.map((d, i) => `<path style="--i:${i}" pathLength="1" d="${d}"/>`).join("")}</g></svg></span><svg ${box} class="tpk draw words${still ? " still" : ""}"><path class="nm" d="${NAME}"/><path class="ln" d="${LINE}"/></svg></span></span>`;
};
const LOGO = `<a class="logo${SITE.logo === "3d" ? " three" : ""}" href="index.html" aria-label="The Pacific Kalvin Academy, home">${(SITE.logo === "3d" ? solidLogo : still => drawLogo(SITE.logo, still))(document.documentElement.classList.contains("loading"))}</a>`;
$("#header").innerHTML = `${LOGO}
  <div class="side"><a class="kept" href="study-abroad.html?saved=1#find" hidden></a><button class="lamp"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="rays" d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M4.600 19.400l2.100-2.100M17.300 6.700l2.100-2.100"/><circle class="disc" cx="12" cy="12" r="4.600"/><path class="moon" d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z"/></svg></button>
    <button class="btn go-chat">Chat with Agent</button><button class="menu-btn" aria-expanded="false" aria-label="Open the menu"><b>Menu</b><i></i></button></div>
  <div class="veil"><svg viewBox="0 0 1440 164" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V4Q720 164 0 4Z"/></svg>
    <div class="veil-in"><div><h2>Talk to us</h2><a href="${SITE.phoneLink}">${SITE.phone}</a><a href="https://wa.me/${SITE.whatsapp}">WhatsApp</a><p>${SITE.hours}</p></div></div></div>
  <nav class="dock" aria-label="Main">${ITEMS.map((p, i) => `<a class="dot${here(p) ? " here" : ""}${p.name === "Apply" ? " last" : ""}" style="--i:${i}" href="${p.page}"${p.page === page ? ' aria-current="page"' : ""}><i>${icon(p.name)}</i><b>${p.name}</b></a>`).join("")}</nav>`;
saved.show();

/* The loading screen, only for the first page of a visit: the 3D logo of the home page in the middle, a number counts to 100,
   and then the green sheet and the blue one behind it lift. It waits for the letters and the first pictures, never longer than 2.6 seconds */
if (document.documentElement.classList.contains("loading")) {
  const root = document.documentElement, t0 = performance.now(), x = document.createElement("div");
  try { sessionStorage.setItem("tpk-seen", 1); } catch {}
  x.className = "loader"; x.setAttribute("role", "status"); x.setAttribute("aria-label", "Loading");
  x.innerHTML = ["blue", "green"].map(c => `<div class="${c}"><svg viewBox="0 0 1440 164" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V4Q720 164 0 4Z"/></svg>${c === "green" ? `<span class="three mark3">${solidLogo(true)}</span><b aria-hidden="true">0%</b>` : ""}</div>`).join("");
  document.body.append(x); root.classList.replace("loading", "loaded");
  const num = $("b", x), parts = [document.fonts.ready, new Promise(ok => document.readyState === "complete" ? ok() : addEventListener("load", ok))];
  let done = 0, shown = 0, over = false;
  parts.forEach(p => p.then(() => done++));
  const end = () => {
    if (over) return; over = true; num.textContent = "100%";
    const o = { duration: calm ? 1 : 760, easing: "cubic-bezier(.7,0,.2,1)", fill: "both" }, UP = "translateY(calc(-100% - 11.5rem))";
    if (!calm) root.classList.add("lifting");
    [...x.children].forEach((d, i) => { const w = { ...o, delay: calm ? 0 : i ? 60 : 200 }; $("svg", d).animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)", offset: .45 }, { transform: "scaleY(.7)" }], w); d.animate([{ transform: "none" }, { transform: UP }], w); });
    setTimeout(() => root.classList.remove("lifting"), 380); setTimeout(() => x.remove(), 1100);
  };
  const count = now => {
    if (over) return;
    const t = now - t0, goal = done === parts.length ? 100 : Math.min(92, done / parts.length * 60 + t / 60);
    shown += Math.max(.2, (Math.min(goal, t / 15) - shown) * .16); shown = Math.min(shown, goal);
    num.textContent = `${Math.round(shown)}%`;
    if (shown > 99.4 || t > 2600) end(); else requestAnimationFrame(count);
  };
  requestAnimationFrame(count);
  setTimeout(end, 2800); x.onclick = end; addEventListener("keydown", end, { once: true });
}

/* Light and dark. `startsDark` in data.js sets how the site opens; the visitor's choice is kept in this browser. The new colours spread from the button in a circle */
{
  const root = document.documentElement, b = $(".lamp"), isDark = () => root.classList.contains("dark");
  const label = () => { b.setAttribute("aria-label", isDark() ? "Switch to light colours" : "Switch to dark colours"); $('meta[name="theme-color"]').content = isDark() ? "#051a14" : "#ffffff"; };
  label();
  b.onclick = () => {
    const turn = () => {
      root.classList.toggle("dark"); label();
      try { localStorage.setItem("tpk-colours", isDark() ? "dark" : "light"); } catch {}
      $$(".shots iframe").forEach(x => x.contentWindow.postMessage({ tpk: "dark", on: isDark() }, "*"));
    };
    if (calm || !document.startViewTransition) return turn();
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("dimming");
    const v = document.startViewTransition(turn);
    v.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 700, easing: "cubic-bezier(.5,0,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
    v.finished.finally(() => root.classList.remove("dimming"));
  };
}
/* The menu. At rest only the "Menu" button shows. It drops a sheet over the page, and the floating icons fly out of the button to
   their places, each with its name. Pointing at an icon opens a message bubble beside it that holds the page itself */
{
  const root = document.documentElement, dock = $(".dock"), dots = $$(".dot"), menu = $(".menu-btn"), veil = $(".veil");
  let busy = false;
  const isOut = () => root.classList.contains("spread");

  /* The message bubble: one for all icons. First a picture of the page, then the live page. It stays small,
     and the page inside scrolls down slowly by itself and comes back to its top */
  document.body.insertAdjacentHTML("beforeend", `<div class="cloud" aria-hidden="true"><div class="frame"><div class="shots">${ITEMS.map(p => `<img alt="" data-src="assets/pages/${p.page.replace(".html", ".webp")}">`).join("")}</div></div></div>`);
  const cloud = $(".cloud"), frame = $(".frame", cloud), shots = $(".shots", cloud), pics = $$("img", cloud);
  let told = -1, soon = 0, gone = 0, swell = 0, lives = [];
  const live = () => lives.find(x => x.k === told);
  const send = (x, m) => x && x.el.contentWindow?.postMessage(m, "*");
  const hush = () => { clearTimeout(soon); clearTimeout(gone); clearTimeout(swell); gone = 0; told = -1; cloud.classList.remove("on"); dots.forEach(x => x.classList.remove("told")); };
  const leave = () => { clearTimeout(soon); if (!gone && !busy) gone = setTimeout(() => { gone = 0; if (told >= 0 && dock.matches(":hover") && !busy) leave(); else hush(); }, 420); };
  const roam = () => { clearTimeout(swell); swell = setTimeout(() => { if (told >= 0) send(live(), { tpk: "roam" }); }, 900); };
  const tell = k => {
    if (busy || k === told || !isOut() || getComputedStyle(cloud).display === "none") return;
    told = k; clearTimeout(swell);
    dots.forEach((x, i) => x.classList.toggle("told", i === k));
    pics.forEach((x, i) => { if (!x.src) x.src = x.dataset.src; x.classList.toggle("on", i === k); });
    /* the live page. The last three stay ready */
    let me = live();
    if (!me) {
      const el = document.createElement("iframe");
      el.name = "tpk-look"; el.tabIndex = -1; el.title = ITEMS[k].name; el.src = ITEMS[k].page;
      shots.append(el); me = { k, el, y: 0, ready: false };
    }
    lives = [...lives.filter(x => x !== me), me];
    while (lives.length > 3) lives.shift().el.remove();
    lives.forEach(x => { x.el.classList.toggle("on", x === me); });
    send(me, { tpk: "top" }); me.y = 0;
    const d = dots[k], rem = parseFloat(getComputedStyle(root).fontSize), box = dock.getBoundingClientRect(), W = innerWidth, H = innerHeight, pad = rem * .55;
    /* the place of the icon at rest: it may still be on its way */
    const y = box.top + d.offsetTop + d.offsetHeight / 2, start = box.right + rem * 3.7, top0 = rem * 5.6;
    /* z: how much smaller than the screen the bubble is. The page inside is laid out exactly as on the screen */
    const z = Math.min(rem * 29, W * .36, W - start - 28 - pad * 2) / W, w = W * z + pad * 2, h = H * z + pad * 2, s = 1;
    const left = start, top = top0 + (H - top0 - 24 - h) / 2, sy = Math.max(top0 - top, Math.min(H - h * s - 12 - top, y - rem * 1.5 - top));
    cloud.classList.toggle("low", y - top - sy > rem * 1.6);
    for (const [n, v] of Object.entries({ left, top, width: w, height: h })) cloud.style[n] = `${v}px`;
    for (const [n, v] of Object.entries({ tip: `${y - top}px`, sx: "0px", sy: `${sy}px`, s, pad: `${pad}px`, z, pw: `${W}px`, ph: `${H}px`, round: `${1.7 / s}rem` })) cloud.style.setProperty(`--${n}`, v);
    cloud.classList.add("on");
    if (!calm) frame.animate([{ transform: `translate(${-rem * 3}px,${y - top}px) scale(.03)`, opacity: 0 }, { opacity: 1, offset: .5 }, { transform: `translate(0,${sy}px) scale(${s})` }], { duration: 360, easing: "cubic-bezier(.3,1.25,.5,1)" });
    if (me.ready) roam();
  };
  dots.forEach((d, k) => {
    d.addEventListener("pointerenter", e => { if (e.pointerType === "touch") return; clearTimeout(gone); gone = 0; clearTimeout(soon); soon = setTimeout(() => tell(k), told < 0 ? 60 : 130); });
    d.addEventListener("pointerleave", leave);
    d.addEventListener("focus", () => { if (d.matches(":focus-visible")) tell(k); });
    d.addEventListener("blur", leave);
  });
  cloud.addEventListener("pointerenter", () => { clearTimeout(gone); gone = 0; clearTimeout(soon); });
  cloud.addEventListener("pointerleave", leave);
  /* the page behind the menu stays still */
  for (const el of [dock, cloud, veil]) el.addEventListener("wheel", e => { if (told < 0 && el.scrollHeight > el.clientHeight + 2) return; e.preventDefault(); }, { passive: false });
  /* what the live page tells: it is ready, or it was pressed */
  addEventListener("message", e => {
    const x = lives.find(x => x.el.contentWindow === e.source), m = e.data;
    if (!x || !m) return;
    if (m.tpk === "ready") { x.ready = true; x.el.classList.add("ready"); if (x.k === told) roam(); }
    if (m.tpk !== "press" || x.k !== told) return;
    const file = /^([\w-]+\.html)(?:\?[\w=&%+.-]*)?$/.exec(m.href || "");
    if (file && file[1] !== ITEMS[told].page && itemOf(file[1])) leap(m.href); else press();
  });

  /* open and close the menu */
  const spread = on => {
    if (on === isOut()) return;
    root.classList.toggle("spread", on);
    menu.setAttribute("aria-expanded", on); menu.setAttribute("aria-label", on ? "Close the menu" : "Open the menu"); $("b", menu).textContent = on ? "Close" : "Menu";
    dock.inert = veil.inert = !on;
    if (!on) return hush();
    const r = menu.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    dots.forEach(d => { const i = $("i", d), b = dock.getBoundingClientRect(); d.style.setProperty("--fx", `${x - b.left - d.offsetLeft - i.offsetWidth / 2}px`); d.style.setProperty("--fy", `${y - b.top - d.offsetTop - d.offsetHeight / 2}px`); });
    pics.forEach(x => { if (!x.src) x.src = x.dataset.src; });
  };
  dock.inert = veil.inert = true;
  menu.onclick = () => { if (!busy) spread(!isOut()); };
  veil.addEventListener("click", e => { if (!e.target.closest("a")) spread(false); });
  addEventListener("keydown", e => { if (e.key !== "Escape" || !isOut()) return; if (told >= 0) return hush(); spread(false); menu.focus(); });

  /* The page change: a blue sheet and then a dark green one fall over the page, each with a round lower edge. The next page starts
     under the green sheet, and both lift again */
  const drop = () => { const x = document.createElement("div"); x.className = "fall"; x.innerHTML = ["blue", "green"].map(c => `<div class="${c}"><svg viewBox="0 0 1440 164" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V4Q720 164 0 4Z"/></svg></div>`).join(""); document.body.append(x); return x; };
  const UP = "translateY(calc(-100% - 11.5rem))", bulge = (x, up, o) => $("svg", x).animate(up ? [{ transform: "scaleY(0)" }, { transform: "scaleY(1)", offset: .45 }, { transform: "scaleY(.7)" }] : [{ transform: "scaleY(1)" }, { transform: "scaleY(1)", offset: .55 }, { transform: "scaleY(0)" }], o);
  const leap = (url, y = 0) => {
    if (busy) return;
    try { if (y) sessionStorage.setItem("tpk-y", y); } catch {}
    if (calm) { location.href = url; return; }
    busy = true;
    const s = drop();
    try { sessionStorage.setItem("tpk-jump", 1); } catch {}
    const runs = [...s.children].map((x, i) => { const o = { duration: 620, delay: i * 130, easing: "cubic-bezier(.7,0,.2,1)", fill: "both" }; bulge(x, false, o); return x.animate([{ transform: UP }, { transform: "none" }], o).finished; });
    runs[1].then(() => { location.href = url; setTimeout(reset, 6000); }, () => {});
  };
  const press = () => { if (told < 0) return; const p = ITEMS[told], y = live()?.y || 0; if (p.page === page && !location.search) { spread(false); scrollTo({ top: y, behavior: "instant" }); } else leap(p.page, y); };
  const reset = () => { $$(".fall").forEach(x => x.remove()); busy = false; spread(false); try { sessionStorage.removeItem("tpk-jump"); sessionStorage.removeItem("tpk-y"); } catch {} };
  /* a page opened from its bubble starts at the height it was scrolled to there */
  try {
    const y = +sessionStorage.getItem("tpk-y"), to = () => scrollTo({ top: y, behavior: "instant" });
    if (y && !root.classList.contains("look")) { sessionStorage.removeItem("tpk-y"); addEventListener("DOMContentLoaded", () => { to(); requestAnimationFrame(to); }); }
  } catch {}
  if (root.classList.contains("landing")) {
    try { sessionStorage.removeItem("tpk-jump"); } catch {}
    const s = drop();
    root.classList.remove("landing"); root.classList.add("lifting");
    const lift = () => { const runs = [...s.children].map((x, i) => { const o = { duration: 720, delay: i ? 40 : 170, easing: "cubic-bezier(.7,0,.2,1)", fill: "both" }; bulge(x, true, o); return x.animate([{ transform: "none" }, { transform: UP }], o).finished; }); Promise.all(runs).then(() => s.remove(), () => {}); setTimeout(() => root.classList.remove("lifting"), 260); };
    Promise.race([document.fonts.ready, new Promise(ok => setTimeout(ok, 350))]).then(() => requestAnimationFrame(() => requestAnimationFrame(lift)));
    setTimeout(() => { s.remove(); root.classList.remove("lifting"); }, 2600);
  }

  /* every link to a page of this site changes page that way */
  const plain = e => !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button);
  dots.forEach((d, k) => { d.onclick = e => { if (!plain(e)) return; e.preventDefault(); e.stopPropagation(); if (told === k) return press(); if (ITEMS[k].page === page && !location.search) { spread(false); scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); } else leap(ITEMS[k].page); }; });
  cloud.onclick = press;
  addEventListener("click", e => {
    const a = e.target.closest?.("a[href]");
    if (!a || e.defaultPrevented || !plain(e) || a.target || a.hasAttribute("download")) return;
    const file = a.getAttribute("href").match(/^([\w-]+\.html)(?:[?#].*)?$/);
    if (!file || !itemOf(file[1])) return;
    if (file[1] === page && a.hash) { spread(false); return; }
    e.preventDefault();
    if (a.getAttribute("href") === page && !location.search) { spread(false); scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); return; }
    leap(a.href);
  });
  /* coming back with the browser's back button */
  addEventListener("pageshow", e => { if (!e.persisted) return; reset(); root.classList.remove("landing", "lifting"); });
}
/* the footer: one line, one row of links, the name of the academy across the page melting away, and a thin bar */
$("#footer").innerHTML = `<div class="foot-top"><p>Affordable education. Global opportunities. Limitless future.</p><nav class="foot" aria-label="Footer">${PAGES.filter(p => p.name !== "Home" && !p.inside && !p.quiet).map(p => `<a href="${p.page}">${p.name}</a>`).join("")}</nav></div>
  <div class="melt" aria-hidden="true"><svg viewBox="0 0 1000 176" preserveAspectRatio="none"><defs><linearGradient id="fg" x1="0" x2="1"><stop offset="0" stop-color="#1b3fd0"/><stop offset=".34" stop-color="#2f7bff"/><stop offset=".62" stop-color="#17a08a"/><stop offset="1" stop-color="#0c6b49"/></linearGradient></defs><text x="-11" y="146" textLength="1013" lengthAdjust="spacingAndGlyphs" fill="url(#fg)">Pacific Kalvin</text></svg><i></i><i></i><i></i><i></i></div>
  <div class="legal"><span>© 2026 The Pacific Kalvin Academy, part of GK Vector Prime Enterprises Pvt Ltd.</span><a href="credits.html">Credits</a></div>`;
/* Chat with Agent: a chat box that answers by keyword, only with what is written in data.js. Anything else goes to WhatsApp */
{
  document.body.insertAdjacentHTML("beforeend", `<button class="btn wa" aria-expanded="false" aria-controls="agent">Chat with Agent</button>
    <section class="agent" id="agent" role="dialog" aria-label="Chat with Agent" hidden>
      <header><img src="assets/girl/face.webp" alt="" width="96" height="96"><div><h2>Chat with Agent</h2><p>Automatic answers, any time</p></div><button class="shut" aria-label="Close the chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></header>
      <div class="talk" role="log" tabindex="0" aria-label="Messages"></div>
      <form><label class="sr" for="agent-q">Your question</label><input id="agent-q" autocomplete="off" maxlength="160" placeholder="Type a message"><button class="btn send" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.500 19.500 12 13 18.500"/></svg></button></form>
      <a class="btn to-wa" target="_blank" rel="noopener">Talk to a person on WhatsApp</a>
    </section>`);
  const open = $(".wa"), box = $("#agent"), talk = $(".talk", box), form = $("form", box), q = $("#agent-q"), person = $(".to-wa", box);
  const NOT = new Set("a an the i im am is are was be do does did can could would will want wants need like to for of in on at and or with about me my you your u we our us it's its what whats which who how when where why there have has get take study studying learn course courses class classes program programs programme programmes degree degrees tell show find give please pls any some all more information info details university universities college from this that offer available after".split(" "));
  const SAME = { it: "computing", ict: "computing", computer: "computing", computers: "computing", computing: "computing", nurse: "nursing", nurses: "nursing", manager: "management", teacher: "childhood", teaching: "childhood", kids: "childhood", children: "childhood", preschool: "childhood", montessori: "childhood", ai: "artificial intelligence", doctor: "mbbs", medicine: "mbbs", medical: "medic", phd: "ph.d", bsc: "b.sc", msc: "m.sc", masters: "master", bachelors: "bachelor", doctorate: "doctorate", hacking: "security", cybersecurity: "cyber", marketing: "marketing", bba: "bba", engineer: "engineering", pharmacist: "pharm", pharmacy: "pharm", accountant: "account", accounting: "account", certificates: "certificate", diplomas: "diploma" };
  const link = (text, url) => ({ text, url }), human = "Use the WhatsApp button below and a counsellor will answer you.";
  const hay = c => `${c.name} ${/\bIT\b|Comput|CSE|Information/.test(c.name) ? "computing" : ""} ${c.level || ""} ${c.about || ""}`.toLowerCase();
  /* small talk. Every kind has a few wordings, used one after the other */
  const START = ["Medicine", "Business", "IELTS", "Study abroad", "Is it free?"], PLACES = ["India", "Dubai", "Malaysia", "Canada", "USA"], turns = {};
  const say = (k, list) => list[(turns[k] = (turns[k] ?? -1) + 1) % list.length];
  const nowIn = () => { const h = +new Date().toLocaleString("en-GB", { timeZone: "Asia/Colombo", hour: "numeric", hourCycle: "h23" }); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };
  const HI = /^(?:(?:h+i+|hi+y+a+|he+l+o+w*|he+y+|hai|hola|yo|dear|sir|madam|miss|there|machan|bro|friend|greetings|ayu ?bo+w?an|a+yubowan|vana?kk?h?am|assalamu? ?alaikum|salam|good ?(?:morning|afternoon|evening|day|night)|gm|morning|evening) )+/;
  const chat = t => {
    const w = t.trim(), is = r => r.test(w);
    if (is(/^(how (are|r) (you|u|things)( doing| today)?|how do you do|hows it going|whats up|wassup|sup|kohomada|kohomadha|oyata kohomada|eppadi irukkinga|epdi irukinga)\b/)) return { say: say("how", ["All good here, thanks for asking! What can I help you find today?", "Doing well, thank you! Are you thinking about a course here, or going abroad?", "Very well, thanks! Tell me what you'd like to study."]), tips: START };
    if (is(/^(thanks?|thank ?(you|u)|thx|tnx|ty|many thanks|istuti|sthuthi|isthuthi|nandri|appreciate)\b/)) return { say: say("ty", ["You're welcome! Is there anything else you'd like to know?", "Happy to help! Ask me anything else you like.", "Any time! Good luck with your plans."]), tips: ["How to apply", "Opening hours", "That's all"] };
    if (is(/^(bye+|good ?bye|see (you|ya|u)|good night|gn|cya|thats all|no thanks|no thank you|nothing( else)?)\b/)) return { say: say("bye", ["Goodbye, and good luck! Come back any time you have a question.", "Take care! We're here whenever you need us.", "Bye for now! I hope to help you again soon."]), wave: true };
    if (is(/^(who are you|who r u|whats your name|what is your name|your name|are you (a |an )?(real|human|person|robot|bot|ai|agent)|is this (a )?(bot|robot|real|ai)|what can you do|help|help me|can you help( me)?|i need help)\b/)) return { say: say("who", ["I'm the academy's chat helper. I answer automatically from what's on this site: courses, countries, intakes and how to apply. For a person, use WhatsApp below.", "I'm an automatic helper, not a person, but I know this site well. Ask me about a subject, a country or how to apply."]), tips: START };
    if (is(/^(ok|okay|okey|k|kk|yes|yeah|yep|ya|sure|great|good|nice|cool|super|perfect|awesome|wow|hari|fine|alright|i see)$/)) return { say: say("ok", ["Great! What would you like to look at next?", "Good! Do you have a subject or a country in mind?", "Lovely. I can show you courses, countries or how to apply."]), tips: START };
    if (is(/^(no|nope|nah|not sure|i dont know|dont know|idk|confused|no idea|maybe)$/)) return { say: say("no", ["No problem, many people start that way. Which of these sounds most like you?", "That's fine! Pick one of these and we'll start from there."]), tips: START };
    if (is(/^(sorry|oops|my bad)\b/)) return { say: "No need to be sorry! What would you like to know?", tips: START };
    if (is(/^(love you|i love you|marry me|you are (cute|beautiful|nice|great|good|smart|awesome)|good (job|bot|work)|well done)\b/)) return { say: say("kind", ["That's kind, thank you! Now, what would you like to study?", "Thank you! Shall we find you a course?"]), tips: START };
    if (is(/\b(stupid|idiot|useless|fuck\w*|shit|damn|bad bot|waste|hate)\b/)) return { say: "I'm sorry this isn't helping. A counsellor can help you better on WhatsApp.", links: [link("Contact page", "contact.html")] };
  };
  /* spelling: a word nobody knows becomes the known word that is one or two letters away */
  let words = null;
  const near2 = (a, b, max) => { if (Math.abs(a.length - b.length) > max) return 9; let p = Array.from({ length: b.length + 1 }, (_, i) => i), pp = null; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let k = 1; k <= b.length; k++) { c[k] = Math.min(p[k] + 1, c[k - 1] + 1, p[k - 1] + (a[i - 1] === b[k - 1] ? 0 : 1)); if (pp && a[i - 1] === b[k - 2] && a[i - 2] === b[k - 1]) c[k] = Math.min(c[k], pp[k - 2] + 1); } pp = p; p = c; } return p[b.length]; };
  const TOPICS = [["uk-diplomas", "othm|uk diplomas?|level 5|extended diplomas?"], ["business-and-management", "pmp|project management professional|fidic|contracts? management"]];
  const spell = t => {
    words ??= new Set([...NOT, ...Object.keys(SAME), ...TOPICS.flatMap(x => x[1].replace(/\?/g, "").split(/[| ]/)), ..."fees price cost payment scholarship scholarships visa accommodation hostel loan ielts medicine medical veterinary flight ticket tickets free charity service sponsor russia china philippines georgia ukraine latvia lithuania poland bangladesh portugal slovenia slovakia estonia bosnia herzegovina belgium hong kong price timing documents passport apply application register enroll admission level levels requirements qualified eligible phone call number contact whatsapp email hours open opening address location office branch accreditation accredited recognised approved staff team lecturer counsellor founder director intake intakes start month semester abroad overseas country countries working online distance subject subjects business engineering psychology hotel tourism law diploma certificate bachelor master doctorate morning afternoon evening thanks hello today things your name help".split(" "), ...[...COURSES.map(c => c.name), ...LANDS.map(c => c.name), ...AREAS.map(a => a.name)].join(" ").toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3)]);
    return t.split(" ").map(w => { if (w.length < 4 || words.has(w) || /\d/.test(w)) return w; const max = w.length > 6 ? 2 : 1; let best = null, d = max + 1; for (const x of words) if (x.length > 3 && x[0] === w[0]) { const n = near2(w, x, max); if (n < d) { d = n; best = x; } } return best || w; }).join(" ");
  };
  const clean = raw => ` ${raw.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9.\s]/g, " ").replace(/\.(?=\s|$)/g, "").replace(/\s+/g, " ").trim()} `;
  const reply = raw => {
    let t = clean(raw).trimStart(), hello = "";
    const greeted = t.match(HI);
    if (greeted) {
      hello = /ayu/.test(greeted[0]) ? "Ayubowan!" : /vana/.test(greeted[0]) ? "Vanakkam!" : /good|^gm|morning|evening/.test(greeted[0]) ? `${nowIn()}!` : say("hi", ["Hi!", "Hello!", "Hey, nice to see you!", "Hi there!"]);
      t = t.slice(greeted[0].length);
      if (!t.trim()) return { say: `${hello} ${say("ask", ["What would you like to study, and where?", "Which subject or country are you interested in?", "Are you looking for a course here in Sri Lanka or abroad?", "How can I help you today?"])}`, tips: START, wave: true };
    }
    const fixed = spell(t.trim()), a = chat(` ${t} `) || chat(` ${fixed} `) || facts(fixed);
    if (!hello) return a;
    return { ...a, say: `${hello} ${a.say}`, wave: true };
  };
  const facts = raw => {
    const t = clean(raw);
    const says = (...w) => w.some(x => new RegExp(`\\b(?:${x})\\b`).test(t));
    const land = COUNTRIES.find(c => t.includes(` ${c.name.toLowerCase()} `)) || (says("america", "american", "united states") ? COUNTRIES.find(c => c.name === "USA") : says("uae", "emirates") ? COUNTRIES.find(c => c.name === "Dubai") : null);
    const uni = BOOKS.find(b => b.place === "India" && says(b.short.toLowerCase()) );
    if (says("ielts")) return { say: says("fees?", "prices?", "costs?", "how much", "pay") ? "IELTS Training is 200$ for each program: the Extensive Program (4 weeks) or the Weekend Batch (6 Saturdays)." : says("time", "timing", "when", "days?", "hours?", "duration", "long", "weekend", "schedule") ? "The Extensive Program is Monday to Friday, 12 pm to 1 pm, for 4 weeks. The Weekend Batch is on 6 Saturdays, 3 pm to 6 pm. Times are in IST." : "Yes, we have IELTS Training with expert guidance, mock tests and study materials. Choose the Extensive Program (4 weeks) or the Weekend Batch (6 Saturdays).", links: [link("IELTS Training", "ielts.html")], tips: ["IELTS price", "IELTS timing", "Study abroad"] };
    /* the five main courses: a word of the course opens it, with its price */
    const mine = c => `${c.name} at TPK Academy is ${usd(c.price[0])} online or ${usd(c.price[1])} physical.`, own = TOPICS.map(([id, w]) => [id, w.split("|").find(x => says(x))]).find(x => x[1]);
    if (own && !(land && !says("tpk"))) {
      const g = PROGRAMS.groups.find(x => x.id === own[0]);
      const about = (g.id === "uk-diplomas" ? [["Tourism", "tourism", "hospitality", "hotel"], ["Information Technology", "in it", "it diploma", "information technology", "computer", "computing"], ["Business Management", "business"]] : [["PMP", "pmp", "project management professional"], ["FIDIC", "fidic", "contracts? management"]]).find(([, ...w]) => says(...w));
      const c = g.list.filter(x => !about || x.name.includes(about[0]));
      return { say: c.map(mine).join(" "), links: c.map(x => link(x.name, academyUrl(g, x))), tips: ["TPK Academy", "How to apply"] };
    }
    /* the prices of the TPK Academy courses: online and physical */
    const priced = says("mini", "mini ?masters?") ? "mini-masters" : says("diplomas?", "foundation") ? "diplomas" : says("certificates?", "certificate courses?", "short courses?") ? "certificates" : "";
    if (says("fees?", "prices?", "pricing", "costs?", "how much", "pay", "payments?") && (priced && !(land && !says("tpk")) || says("tpk"))) {
      const of = PROGRAMS.groups.filter(g => g.price && (!priced || g.id === priced)), sum = g => `${g.id === "certificates" ? "A Certificate Course" : `A ${g.kind}${g.id === "mini-masters" ? " program" : ""}`} at TPK Academy is ${usd(g.price[0])} online or ${usd(g.price[1])} physical.${g.each ? ` Each course in it is ${usd(g.each[0])} online or ${usd(g.each[1])} physical.` : ""}`;
      const extra = PROGRAMS.groups.flatMap(g => g.list.filter(c => c.price && (!priced || priced === "diplomas" && g.id === "uk-diplomas")).map(c => [g, c]));
      return { say: [...of.map(sum), ...extra.map(x => mine(x[1]))].join(" "), links: [...of.map(g => link(g.name, academyUrl(g))), ...(extra.length ? [link("All programs", "tpk-academy.html")] : [])], tips: ["Certificate course price", "Professional Diploma price", "Mini Master's price"].filter((x, i) => PROGRAMS.groups[i].id !== priced) };
    }
    const FREE = "Our service is 100% free, sponsored by Ganesh Ullam Charity. You pay only the actual costs, such as tuition, visa fees, flight tickets and accommodation.";
    if (!says("feel free") && says("free", "charity", "sponsor\\w*", "ganesh", "ullam", "service charges?", "your charges?", "agent fees?", "consult\\w* fees?")) return { say: FREE, links: [link("About our free service", "index.html#free")], tips: ["Scholarships", "How to apply"] };
    const med = MEDICINE.flatMap(g => g.lands).find(n => t.includes(` ${n.toLowerCase().replace(/&/g, " ").replace(/\s+/g, " ")} `) || n.startsWith("Bosnia") && says("bosnia"));
    if (!says("fees?", "prices?", "costs?", "how much") && (says("medicine", "mbbs", "doctor", "medical (?:education|degrees?|programs?|programmes?|schools?|studies|courses?|university|universities)") || /^ medical $/.test(t) || says( "veterinary", "vet", "animals?")) && !uni && !land || med && !says("fees?", "prices?", "costs?", "how much") && !LANDS.some(l => l.name === med)) return { say: med ? `Yes, you can ask us about medicine in ${med}, human or veterinary. ${human}` : `We help with medicine, human and veterinary, in ${MEDICINE[0].lands.slice(0, -1).join(", ")} and ${MEDICINE[0].lands.at(-1)}, and in more countries. MBBS in India is on our course list too.`, links: [med ? link(`Ask about medicine in ${med}`, `contact.html?course=${encodeURIComponent(`Medicine in ${med}`)}`) : link("Countries for medicine", "global-medical-education.html"), link("Search MBBS", "study-abroad.html?find=MBBS#find")] };
    if (says("flights?", "tickets?", "ticketing", "air ?tickets?")) return { say: `Yes, we help with flight ticket booking. ${FREE}`, tips: ["Accommodation", "Visa"] };
    if (says("accommodation", "hostels?", "rooms?", "stay")) return { say: `Yes, we help with accommodation and hostel arrangements. ${FREE}`, tips: ["Flight tickets", "Visa"] };
    if (says("fees?", "prices?", "pricing", "costs?", "how much", "payments?", "pay", "installments?", "instalments?")) return { say: `Good question! Fees depend on the course and the level, so a counsellor will give you the right figure. Our own service is 100% free. ${human}`, tips: ["TPK Academy prices", "IELTS price"] };
    if (says("intakes?", "intake", "semester", "which month", "what month", "when.*(start|begin|open)", "start date", "starting")) {
      const c = LANDS.find(l => says(l.name.toLowerCase()) || l.also && says(l.also)) || (land && LANDS.find(l => l.page === land.page));
      return c ? { say: `The usual intake for ${c.name === "United Kingdom" || c.name === "Netherlands" ? "the " : ""}${c.name} is ${monthsOf(c)}. Apply a few months before.`, links: [link(`About ${c.name}`, landUrl(c))], tips: ["How to apply", "Opening hours"] } : { say: "It depends on the country. Which one do you have in mind?", tips: PLACES.map(p => `${p} intake`) };
    }
    if (says("scholarships?", "financial", "discounts?")) return { say: QUESTIONS[2].a, links: [link("Ask about a scholarship", "contact.html?course=Scholarship")], tips: ["How to apply", "Opening hours"] };
    const kind = PROGRAMS.groups.find(g => g.id === (says("mini", "mini masters?") ? "mini-masters" : says("professional diplomas?") ? "diplomas" : says("certificate courses?", "short courses?") ? "certificates" : ""));
    if (kind) return { say: `We have ${kind.list.length} ${kind.name} at TPK Academy. ${kind.more}`, links: [link(`See ${kind.name}`, academyUrl(kind))] };
    if (says("hybrid", "your academy", "physical academy", "tpk")) return { say: SITE.ownCourses, links: [link("TPK Academy", "tpk-academy.html")] };
    if (says("bridge", "bridging", "no a l", "without a l", "dont have a l", "failed a l", "after o l", "o l only", "only o l", "o l")) return { say: "No A/L? You can do a bridge course first and then start your degree.", links: [link("Ask a counsellor", "contact.html?course=Bridge%20course")], tips: ["Study abroad", "Scholarships"] };
    if (says("a l", "al", "advanced level", "entry", "qualifications?", "requirements?", "eligible", "eligibility", "passes")) return { say: QUESTIONS[0].a, links: [link("Ask a counsellor", "contact.html")], tips: ["Bridge course", "Study abroad"] };
    if (says("visas?")) return { say: `Yes, we help you with the visa process, and with admission and scholarships too. Our service is 100% free. ${human}`, tips: ["How to apply", "Scholarships"] };
    if (says("loans?")) return { say: `That depends on the country and on you. ${human}` };
    if (says("documents?", "nic", "passport", "how to apply", "how do i apply", "apply", "application", "register", "enrol", "enroll", "admission")) return { say: `${QUESTIONS[3].a} The form takes three short steps.`, links: [link("Start your application", "apply.html")] };
    if (says("levels?", "a l", "o l", "after al", "after ol", "qualified", "eligible", "eligibility", "requirements?", "start at")) return { say: QUESTIONS[1].a, links: [link("Ask a counsellor", "contact.html")] };
    if (says("phone", "call", "number", "contact", "whatsapp", "email", "hours", "opening hours", "open", "opening", "timing")) return { say: `Call ${SITE.phone}, ${SITE.hours}, or send a message on WhatsApp.`, links: [link("Contact page", "contact.html")] };
    if (says("address", "location", "located", "office", "branch", "visit")) return { say: "For more info, message us on WhatsApp with the button below." };
    if (says("accredit\\w*", "recogni\\w*", "ugc", "approved", "genuine", "valid")) return { say: "The home page shows our accreditations and recognitions.", links: [link("Accreditations and recognitions", "index.html#recognition")] };
    if (says("staff", "team", "lecturers?", "ceo", "director", "founder", "counsell?ors?")) return { say: "You can meet the team on the Staff page.", links: [link("Staff", "staff.html")] };
    if (says("agent", "human", "person", "someone", "real")) return { say: `My answers are automatic, but our counsellors are real. ${human}` };

    /* countries without a page of their own. "UK" alone may also mean a UK diploma, so that is asked about further down */
    const ask4 = c => ({ say: `A counsellor can go through your options in ${c.name === "United Kingdom" || c.name === "Netherlands" ? "the " : ""}${c.name}. ${human}`, links: [link(`About ${c.name}`, landUrl(c)), link("Top universities there", `study-abroad.html?land=${encodeURIComponent(c.name)}#universities`)] });
    const other = LANDS.find(c => !c.page && says(c.name.toLowerCase()));
    if (other) return ask4(other);
    /* a subject area with no course on this site yet, such as law */
    const bare = AREAS.find(x => x.also && says(x.also) && !COURSES.some(c => x.match.test(c.name)));
    if (bare) return { say: `${bare.name} is one of our subject areas. ${human}`, links: [link("Find a course", "study-abroad.html#find")] };

    /* courses: what is left of the message once the small words, the country and the university are out */
    const skip = new Set([...NOT, ...(land ? [land.name.toLowerCase(), "america", "american", "united", "states", "uae", "emirates"] : []), ...(uni ? `${uni.name} ${uni.short}`.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/) : [])]);
    const keys = t.trim().split(" ").filter(w => w && (w === "it" || !skip.has(w))).map(w => SAME[w] || w);
    const pool = COURSES.filter(c => (!land || c.place === land.name) && (!uni || c.university === uni.name));
    const at = keys.map(k => new RegExp(`(?:^|[^a-z])${k.replace(/[.]/g, "\\.")}`));
    const hits = keys.length ? pool.filter(c => at.every(x => x.test(hay(c)))) : [];
    if (hits.length) {
      const named = c => at.every(x => x.test(c.name.toLowerCase())), list = [...hits].sort((a, b) => named(b) - named(a)), few = [];
      list.forEach(c => { if (few.length < 4 && !few.some(x => x.name === c.name)) few.push(c); });
      const from = c => c.university || (c.place === "TPK" ? "TPK Academy" : c.place);
      const more = land ? link(`Study in ${land.name}`, land.page) : link("Search all courses", "study-abroad.html#find");
      return { say: `I found ${hits.length} ${hits.length === 1 ? "course" : "courses"}${uni ? ` at ${uni.name}` : land ? ` in ${land.name}` : ""}.${hits.length > few.length ? " Here are some of them." : ""}`, links: [...few.map(c => ({ ...link(c.name, `study-abroad.html?find=${encodeURIComponent(c.name)}#find`), small: from(c) })), ...(hits.length > few.length ? [more] : [])] };
    }
    const near = LANDS.find(c => c.also && says(c.also));
    if (near) return ask4(near);
    const field = !land && !uni && AREAS.find(a => a.also && says(a.also));
    if (field) return { say: `${field.name} is one of our subject areas. ${human}`, links: [link("Find a course", "study-abroad.html#find")] };
    if (uni) return { say: uni.about, links: [pool.length ? link(`See its ${pool.length} courses`, "study-in-india.html") : link("Open its book", "study-in-india.html#books")] };
    if (land) {
      const n = pool.length, unis = [...new Set(pool.map(c => c.university).filter(Boolean))];
      if (keys.length && n) return { say: `I found no course like that in ${land.name}, but we have ${n} others there.`, links: [link(`See ${land.name}`, land.page)] };
      return n ? { say: `We have ${n} courses for ${land.name}${unis.length > 1 ? `. The universities there are ${BOOKS.filter(b => b.place === land.name).map(b => b.short).join(", ")}` : ""}.`, links: [link(`See ${land.name}`, land.page)] }
        : { say: `A counsellor can tell you about studying in ${land.name}. ${human}`, links: [link(`See ${land.name}`, land.page)] };
    }
    if (says("abroad", "overseas", "foreign", "country", "countries")) return { say: `You can ask us about ${LANDS.length} countries. These have their own page.`, links: [...COUNTRIES.map(c => link(c.name, c.page)), link("See all countries", "study-abroad.html#countries")] };
    if (says("online", "distance", "work", "working", "job", "part time")) return { say: `We help you study at a physical university abroad. The certificates, diplomas and Mini Master's at TPK Academy can be studied online or physically.`, links: [link("See the countries", "study-abroad.html"), link("TPK Academy", "tpk-academy.html")] };
    if (says("courses?", "class", "classes", "programs?", "programmes?", "degrees?", "subjects?")) return { say: `We have 155+ degree programs: MBBS, B.Eng, B.Sc, MBA, M.Sc and PhD. Type a subject, such as business, or search the full list.`, links: [link("Search all courses", "study-abroad.html#find")] };
    return { say: say("none", [`Sorry, I don't know that one yet. ${human}`, `I'm not sure about that. ${human}`]), tips: START };
  };
  const bubble = (cls, text) => { const p = document.createElement("p"); p.className = cls; p.textContent = text; talk.append(p); return p; };
  const down = () => talk.scrollTo({ top: talk.scrollHeight, behavior: "instant" });
  const past = () => { try { return JSON.parse(sessionStorage.getItem("tpk-chat")) || []; } catch { return []; } };
  const answer = (box, text) => {
    const a = reply(text);
    box.textContent = a.say;
    if (a.links) {
      const list = document.createElement("div"); list.className = "found";
      a.links.forEach(l => { const x = document.createElement("a"); x.href = l.url; x.textContent = l.text; if (l.small) { const m = document.createElement("small"); m.textContent = l.small; x.append(m); } list.append(x); });
      box.after(list);
    }
    $$(".tips", talk).forEach(x => x.remove());
    if (a.tips) tipsOf(a.tips);
    return a;
  };
  const tipsOf = list => { const tips = document.createElement("div"); tips.className = "tips"; list.forEach(t => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = () => ask(t); tips.append(b); }); talk.append(tips); };
  const ask = (text, old) => {
    bubble("mine", text);
    person.href = waLink(`Hello, I have a question: ${text}`);
    const b = bubble("reply", "");
    if (old || calm) { answer(b, text); return down(); }
    try { sessionStorage.setItem("tpk-chat", JSON.stringify([...past(), text].slice(-12))); } catch {}
    b.innerHTML = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>';
    down();
    setTimeout(() => { const a = answer(b, text); if (a.wave) window.girl?.greet(null, a.say); else window.girl?.say(a.say); down(); }, 650 + Math.random() * 450);
  };
  let begun = false;
  const show = on => {
    box.hidden = !on; open.setAttribute("aria-expanded", on); document.documentElement.classList.toggle("chatting", on);
    if (!on) return open.focus({ preventScroll: true });
    if (!begun) {
      begun = true;
      person.href = waLink("Hello, I would like to ask about a course.");
      bubble("reply", "Hi there! 👋 Welcome to The Pacific Kalvin Academy.");
      bubble("reply", "What would you like to study, and where?");
      tipsOf(START);
      past().forEach(t => ask(t, true));
    }
    down();
    if (matchMedia("(hover: hover)").matches) q.focus({ preventScroll: true });
  };
  open.onclick = () => show(true);
  $(".shut", box).onclick = () => show(false);
  box.addEventListener("keydown", e => { if (e.key === "Escape") show(false); });
  form.onsubmit = e => { e.preventDefault(); const t = q.value.trim(); if (!t) return; q.value = ""; ask(t); };
  /* on the home page the button waits until the opening has been read. On small screens it steps aside for the footer */
  const place = () => open.classList.toggle("away", page === "index.html" && scrollY < innerHeight * .35 || innerWidth <= 900 && $("#footer").getBoundingClientRect().top < innerHeight - 80);
  addEventListener("scroll", place, { passive: true });
  place();
}

/* The home page: a round button floats at the bottom left. It opens a column of round icons and turns into a cross.
   An icon without an address in js/data.js is left out */
if (page === "index.html") {
  const all = [["Facebook", SITE.facebook, '<path d="M14 8.200h3.200V4.200H14c-2.900 0-4.900 2-4.900 4.900v2.300H6.300v4h2.800V24h4.100v-8.600h3.100l.700-4h-3.800V9.300c0-.700.400-1.100.800-1.100z"/>'],
    ["WhatsApp", `https://wa.me/${SITE.whatsapp}`, '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>'],
    ["Instagram", SITE.instagram, '<path fill-rule="evenodd" d="M7 1h10a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H7a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6zm0 2.200A3.800 3.800 0 0 0 3.200 7v10A3.800 3.800 0 0 0 7 20.800h10a3.800 3.800 0 0 0 3.800-3.800V7A3.800 3.800 0 0 0 17 3.200zm5 3.200a5.600 5.600 0 1 1 0 11.200 5.600 5.600 0 0 1 0-11.200zm0 2.200a3.400 3.400 0 1 0 0 6.800 3.400 3.400 0 0 0 0-6.800zm5.900-3.900a1.350 1.350 0 1 1 0 2.700 1.350 1.350 0 0 1 0-2.700z"/>'],
    ["YouTube", SITE.youtube, '<path d="M23.500 6.200a3 3 0 0 0-2.100-2.100C19.500 3.600 12 3.600 12 3.600s-7.500 0-9.400.5A3 3 0 0 0 .5 6.200 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.800 3 3 0 0 0 2.100 2.100c1.900.5 9.400.5 9.400.5s7.500 0 9.400-.5a3 3 0 0 0 2.100-2.100A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.800zM9.600 15.600V8.400l6.200 3.600z"/>'],
    ["Call us", SITE.phoneLink, '<path d="M6.600 10.800c1.400 2.800 3.800 5.100 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.3 0 .7-.3 1z"/>']].filter(x => x[1]);
  document.body.insertAdjacentHTML("beforeend", `<div class="social"><div id="social">${all.map(([name, url, art], i) => `<a style="--i:${all.length - 1 - i}" href="${url}"${url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""} aria-label="${name}" title="${name}"><svg viewBox="0 0 24 24" aria-hidden="true">${art}</svg></a>`).join("")}</div>
    <button aria-label="Contact and social media" aria-expanded="false" aria-controls="social"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="talk" d="M12 3.500a8.500 8.500 0 1 1-3.700 16.150L3.500 20.700l1.200-4.500A8.500 8.500 0 0 1 12 3.500Z"/><path class="cross" d="M6 6l12 12M18 6 6 18"/></svg></button></div>`);
  const box = $(".social"), b = $("button", box), show = on => { box.classList.toggle("on", on); b.setAttribute("aria-expanded", on); };
  b.onclick = () => show(!box.classList.contains("on"));
  addEventListener("pointerdown", e => { if (!box.contains(e.target)) show(false); });
  box.addEventListener("keydown", e => { if (e.key === "Escape") { show(false); b.focus(); } });
}

/* The staircase: every level is a solid step. The chosen step slides forward */
if ($("#stairs")) {
  const box = $("#stairs"), text = $("#step-text"), n = STEPS.length;
  box.style.setProperty("--n", n);
  box.innerHTML = `<div class="flight">${STEPS.map((l, k) => `<div class="step${k > (n - 1) / 2 ? " deep" : ""}" style="--i:${k};--k:${(k / (n - 1)).toFixed(2)}"><i class="tread"></i><i class="wallside"></i><button><b>${l.short}</b><span>${l.time || ""}</span></button></div>`).join("")}</div>`;
  const step = i => {
    const l = STEPS[i];
    $$(".step", box).forEach((x, k) => { x.classList.toggle("on", k === i); $("button", x).setAttribute("aria-pressed", k === i); });
    text.innerHTML = `<h3>${l.name}</h3><p>${l.time ? `Takes ${l.time}. ` : ""}${l.focus}</p><a class="link" href="apply.html?course=${encodeURIComponent(l.name)}">Apply for this level</a>`;
  };
  $$(".step button", box).forEach((b, k) => { b.onclick = () => step(k); });
  step(0);
}

const spot = l => l.place || l.name;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthsOf = c => c.intake.map(m => MONTHS[m - 1]).join(" and ");
/* Countries: names beside the globe on the home page, cards on the country pages */
const landUrl = c => c.page || `country.html?to=${encodeURIComponent(c.name)}`;
if ($("#lands")) $("#lands").innerHTML = LANDS.map(c => `<a href="${landUrl(c)}">${flag(c.name)}<span>${c.name}</span></a>`).join("");

/* A country page: the way there on the map, some facts and the other countries.
   A country without universities on this site yet has no page of its own: country.html?to=Germany */
if (page === "country.html" && !LANDS.some(l => l.name === query.get("to") && !l.page)) location.replace(LANDS.find(l => l.name === query.get("to"))?.page || "study-abroad.html#countries");
else if ($("#route")) {
  const c = LANDS.find(l => page === "country.html" ? l.name === query.get("to") : l.page === page);
  const R = Math.PI / 180, [a, b] = [[79.9, 6.9], c.at], km = 6371 * Math.acos(Math.sin(a[1] * R) * Math.sin(b[1] * R) + Math.cos(a[1] * R) * Math.cos(b[1] * R) * Math.cos((a[0] - b[0]) * R));
  const clock = new Date().toLocaleString("en-GB", { timeZone: c.zone, weekday: "long", hour: "numeric", minute: "2-digit", hour12: true });
  const mins = zone => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) / 6e4; };
  const gap = (mins(c.zone) - mins("Asia/Colombo")) / 60, hours = Math.abs(gap), h = `${Math.floor(hours) || ""}${hours % 1 ? "½" : ""} ${hours === 1 ? "hour" : "hours"}`;
  $("#route").dataset.to = c.name;
  $("#facts").innerHTML = [[`Time in ${c.city || (c.place === "Dubai" ? "Dubai" : c.name)}`, clock], ["Compared with Sri Lanka", gap ? `${h} ${gap > 0 ? "ahead" : "behind"}` : "Same time"], [c.name === "India" ? "Colombo to Bengaluru" : "From Colombo", `About ${(Math.round(km / 100) * 100).toLocaleString("en-US")} km`], ["Language", c.speak], ["Money", c.money]].map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join("");
  if ($("#others")) $("#others").innerHTML = LANDS.filter(l => l !== c).map(l => `<a href="${landUrl(l)}">${flag(l.name)}<span>${l.name}</span></a>`).join("");
  if (page === "country.html") {
    const the = c.name === "United Kingdom" || c.name === "Netherlands" ? "the " : "", title = $("#to-name");
    document.title = `Study in ${the}${c.name} from Sri Lanka | TPK Academy`; mainAddress(landUrl(c));
    title.textContent = `Study in ${the}${c.name}`;
    title.style.setProperty("--f", `${Math.min(13, 118 / Math.max(...c.name.split(" ").map(w => w.length))).toFixed(1)}vw`);
    $("#to-lead").textContent = `Thinking about ${the}${c.name}? Tell us what you want to study and a counsellor will go through your options with you.`;
    $("#ask").dataset.country = the + c.name;
    $("#to-note").innerHTML = `<a class="btn line" href="study-abroad.html?land=${encodeURIComponent(c.name)}#universities">Top universities in ${the}${c.name}</a>`;
  }
}

/* The globe card and the accreditations lie on each other like cards: each one waits while the next slides over it.
   A card taller than the screen waits only after its end has been seen */
$$(".pile > *").forEach((x, i) => { x.style.setProperty("--n", i); new ResizeObserver(() => x.style.setProperty("--tall", `${x.offsetHeight}px`)).observe(x); });

/* IELTS Training and the countries for medicine. A country opens the question form with the subject filled in */
/* the line icons draw themselves when they come into view */
$$(".aids, .path, .batches").forEach(x => new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { x.classList.add("drawn"); me.disconnect(); } }, { threshold: .2 }).observe(x));
/* The logo of Ganesh Ullam Charity in 3D: the hands and the name are stacks of the same picture, the butterfly flies in front and beats its wings.
   It turns by itself and towards the mouse. The pictures are assets/img/charity-*.webp; without JavaScript the flat logo stays */
$$(".gift figure").forEach(box => {
  const pic = (n, z, c = "") => `<img src="assets/img/charity-${n}.webp" alt="" class="${c}" style="--z:${z}" width="800" height="583" decoding="async">`, pile = (n, from, to) => Array.from({ length: to - from }, (_, i) => pic(`${n}-side`, from + i)).join("") + pic(n, to);
  box.classList.add("solid"); box.setAttribute("role", "img"); box.setAttribute("aria-label", "Ganesh Ullam Charity");
  box.innerHTML = `<div class="lean"><div class="spin">${Array.from({ length: 9 }, (_, i) => `<i style="--z:${i - 9}"></i>`).join("")}<div class="face"></div>${pic("shadow", 1, "shade")}${pile("name", 2, 6)}${pile("hands", 2, 15)}<div class="fly">${pic("wings", 0, "flap")}${pic("body", 0)}${pic("body", 1)}</div></div></div>`;
  const lean = $(".lean", box), card = box.closest(".gift");
  if (!calm) {
    card.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const r = box.getBoundingClientRect(), s = v => Math.max(-1, Math.min(1, v)); lean.style.setProperty("--ry", `${s((e.clientX - r.left - r.width / 2) / r.width) * 15}deg`); lean.style.setProperty("--rx", `${s((e.clientY - r.top - r.height / 2) / r.height) * -11}deg`); });
    card.addEventListener("pointerleave", () => { lean.style.removeProperty("--ry"); lean.style.removeProperty("--rx"); });
  }
  new IntersectionObserver(all => all.forEach(e => box.classList.toggle("off", !e.isIntersecting))).observe(box);
});

/* Medical icons, drawn as thin lines that draw themselves (64 x 64) */
const MEDICONS = {
  doctor: '<circle cx="32" cy="17" r="10"/><path d="M22.6 13.5q9.400 4.5 18.800 0"/><path d="M10 58v-6a15 15 0 0 1 15-15h14a15 15 0 0 1 15 15v6"/><path d="M25 37l7 10 7-10"/><path d="M20 38v7"/><path d="M15 54v-3.5a5 5 0 0 1 10 0V54"/><path d="M45 38.5V46"/><circle cx="45" cy="49.5" r="3.5"/>',
  stethoscope: '<path d="M17 7h-5v17a13 13 0 0 0 26 0V7h-5"/><path d="M25 37v7a13 13 0 0 0 26 0v-7"/><circle cx="51" cy="31" r="6"/><circle cx="51" cy="31" r="1.5"/>',
  heart: '<path d="M32 56C14 44 7 34 7 24.5a12.5 12.5 0 0 1 25-5 12.5 12.5 0 0 1 25 5C57 34 50 44 32 56z"/><path d="M8.5 32H21l4-9 7 17 5-12 2 4h16.5"/>',
  syringe: '<g transform="rotate(45 32 32)"><rect x="24" y="17" width="16" height="29" rx="2.5"/><path d="M32 46v13"/><path d="M32 17V6"/><path d="M25 6h14"/><path d="M24 25h6"/><path d="M24 32h6"/><path d="M24 39h6"/></g>',
  dog: '<path d="M20 22c0-7 5-10 12-10s12 3 12 10v13c0 9-5 15-12 15s-12-6-12-15z"/><path d="M21 17C14 12 7 16 7 23c0 8 2 14 6 15 4 0 6-4 7-9"/><path d="M43 17c7-5 14-1 14 6 0 8-2 14-6 15-4 0-6-4-7-9"/><path d="M27 26v2.5"/><path d="M37 26v2.5"/><path d="M28.5 35.5h7L32 39.5z"/><path d="M32 39.5V42"/><path d="M27.5 43.5q4.5 3 9 0"/>',
  paw: '<path d="M32 31c-7 0-15 9-15 16 0 6 5 8 9 7 4-1.300 8-1.300 12 0 4 1 9-1 9-7 0-7-8-16-15-16z"/><ellipse cx="14" cy="29" rx="5" ry="7" transform="rotate(-22 14 29)"/><ellipse cx="25" cy="16" rx="5" ry="7.5" transform="rotate(-7 25 16)"/><ellipse cx="39" cy="16" rx="5" ry="7.5" transform="rotate(7 39 16)"/><ellipse cx="50" cy="29" rx="5" ry="7" transform="rotate(22 50 29)"/>',
  bag: '<rect x="7" y="20" width="50" height="36" rx="6"/><path d="M23 20v-5a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v5"/><path d="M32 29v18"/><path d="M23 38h18"/>',
  pill: '<g transform="rotate(45 32 32)"><rect x="21" y="8" width="22" height="48" rx="11"/><path d="M21 32h22"/><path d="M27 19v6"/></g>'
};
const medicon = (n, i = 0) => `<svg class="drawn" viewBox="0 0 64 64" style="--k:${i}" aria-hidden="true">${MEDICONS[n].replace(/<(path|circle|rect|ellipse) /g, '<$1 pathLength="1" ')}</svg>`;
$$("[data-icons]").forEach(x => { x.innerHTML = `<svg class="pulse" viewBox="0 0 800 120" preserveAspectRatio="none"><path pathLength="1" d="M0 70h150l14-22 14 22h40l16 14 26-76 28 104 20-42h112l14-22 14 22h40l16 14 26-76 28 104 20-42h218"/></svg>${x.dataset.icons.split(" ").map(medicon).join("")}`; });
/* the panel on the home page: flags and icons climb in three columns, like the brochures of India */
if ($("#medics")) {
  const lands = MEDICINE.flatMap(g => g.lands), names = Object.keys(MEDICONS), cols = [[], [], []];
  lands.forEach((n, i) => cols[i % 3].push(`<span>${flag(n)}<b>${n}</b></span>`));
  names.forEach((n, i) => cols[i % 3].splice(1 + 3 * Math.floor(i / 3) - (i % 3 === 1), 0, `<span class="sign">${medicon(n, i)}</span>`));
  $("#medics").innerHTML = `<div>${cols.map((c, i) => `<p style="--i:${i}">${c.join("")}${c.join("")}</p>`).join("")}</div>`;
}
if ($("#medic")) $("#medic").innerHTML = MEDICINE.map(g => `<section class="sec"><h2>${g.title}</h2><div class="medic">${g.lands.map(n => `<a href="contact.html?course=${encodeURIComponent(`Medicine in ${n}`)}">${flag(n)}<span>${n}</span></a>`).join("")}${g.more ? '<a class="else" href="contact.html?course=Medicine"><span>and more</span></a>' : ""}</div></section>`).join("");

$$("[data-flag]").forEach(x => { x.innerHTML = flag(x.dataset.flag); });

/* The totals: every digit is a strip of numbers that rolls to its place */
$$(".totals").forEach(box => {
  box.insertAdjacentHTML("beforeend", TOTALS.map(t => {
    let k = 0;
    return `<div class="count-row"><p class="roll" role="img" aria-label="${t.number}">${[...t.number].map(x => /\d/.test(x) ? `<span class="wheel" aria-hidden="true"><span style="--to:${10 + +x};--k:${k++}">${"01234567890123456789".split("").map((d, n) => `<i${n === 10 + +x ? ' class="me"' : ""}>${d}</i>`).join("")}</span></span>` : `<span aria-hidden="true">${x}</span>`).join("")}</p><p class="what"><b>${t.what}</b>${t.note ? `<small>${t.note}</small>` : ""}</p></div>`;
  }).join(""));
  if (calm) return;
  $$(".count-row", box).forEach(row => {
    row.classList.add("zero");
    const io = new IntersectionObserver(all => { if (all.some(e => e.isIntersecting)) { io.disconnect(); row.classList.remove("zero"); } }, { threshold: .35 });
    io.observe(row);
  });
});

const PLANE = new Path2D("M21.5 12c0-.9-.9-1.500-2-1.500h-5L9.200 2.500H7l2.300 8H4.900L3.200 8.200H1.500L2.600 12l-1.100 3.800h1.700l1.700-2.300h4.400l-2.300 8h2.200l5.300-8h5c1.100 0 2-.6 2-1.500Z");
/* The globe. Routes leave Sri Lanka; the globe turns to one country after another, or to the one you point at */
if ($("#globe") && typeof LAND !== "undefined") {
  const cv = $("#globe"), g = cv.getContext("2d"), rows = $$("#lands a"), R = Math.PI / 180;
  const vec = (lon, lat) => [Math.cos(lat * R) * Math.sin(lon * R), Math.sin(lat * R), Math.cos(lat * R) * Math.cos(lon * R)];
  const mix = (a, b, t) => { const w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return a.map((v, i) => v * p + b[i] * q); };
  const small = innerWidth <= 900, dots = [];
  for (let i = 0; i < LAND.length; i += small ? 4 : 2) dots.push(vec(LAND[i] / 10, LAND[i + 1] / 10));
  const home = vec(79.9, 6.9), trips = LANDS.map(c => {
    const to = vec(...c.at), far = Math.acos(home[0] * to[0] + home[1] * to[1] + home[2] * to[2]), mid = mix(home, to, .5);
    /* seen from straight above, a route over a ball is a straight line. So the globe is turned a little to the side of the route, and the route shows as an arc */
    let side = [home[1] * to[2] - home[2] * to[1], home[2] * to[0] - home[0] * to[2], home[0] * to[1] - home[1] * to[0]]; const long = Math.hypot(...side) * (side[1] > 0 ? -1 : 1), tilt = .3 + Math.min(.22, far * .1), eye = mid.map((v, i) => v * Math.cos(tilt) + side[i] / long * Math.sin(tilt));
    return { c, far, to, lon: Math.atan2(eye[0], eye[2]), lat: Math.asin(eye[1]), zoom: Math.max(1, Math.min(2.1, .9 / far)), path: Array.from({ length: 65 }, (_, k) => { const lift = 1 + Math.sin(k / 64 * Math.PI) * Math.min(.3, far * .4); return mix(home, to, k / 64).map(v => v * lift); }), ground: Array.from({ length: 41 }, (_, k) => mix(home, to, k / 40)) };
  });
  /* the other countries that have room for their small plane in the view of a trip: away from its route, its names and each other */
  trips.forEach(tr => {
    const cl = Math.cos(tr.lon), sl = Math.sin(tr.lon), ct = Math.cos(tr.lat), st = Math.sin(tr.lat), at = v => { const z = v[0] * sl + v[2] * cl; return [(v[0] * cl - v[2] * sl) * tr.zoom, (v[1] * ct - z * st) * tr.zoom, v[1] * st + z * ct]; };
    const kept = tr.path.map(at), ends = [at(home), at(tr.to)], near = (a, b, d) => Math.hypot(a[0] - b[0], a[1] - b[1]) < d;
    tr.beside = trips.filter(o => { if (o === tr) return false; const p = at(o.to); if (p[2] < .25 || Math.hypot(p[0], p[1]) > .88 || kept.some(q => near(p, q, .15)) || ends.some(q => near(p, q, .34))) return false; kept.push(p); return true; });
  });
  let size = 0, dpr = 1, now = 0, lon = trips[0].lon - 2.4, lat = .3, zoom = .9, since = performance.now(), seen = false, drag = null, held = false, raf = 0;
  const box = $("#now");
  const tellNow = () => { if (!box) return; const c = trips[now].c, n = COURSES.filter(x => x.place === spot(c)).length; box.innerHTML = `<p>${flag(c.name)}<b>${spot(c)}</b></p><p>Usual intake: ${monthsOf(c)}. ${n ? `${n} ${n === 1 ? "course" : "courses"} here.` : "Ask us for courses."}</p>`; };
  const pick = i => { if (i === now) return; now = i; since = performance.now(); rows.forEach((x, k) => x.classList.toggle("on", k === i)); tellNow(); };
  rows.forEach((x, i) => { x.onpointerenter = x.onfocus = () => { held = true; pick(i); }; x.onpointerleave = x.onblur = () => { held = false; since = performance.now(); }; });
  addEventListener("fly", e => pick(LANDS.indexOf(e.detail)));
  rows[0]?.classList.add("on"); tellNow();
  const sheet = document.createElement("canvas"), p = sheet.getContext("2d");
  const paint = (r, cx, cy, cl, sl, ct, st) => {
    if (sheet.width !== cv.width) sheet.width = sheet.height = cv.width;
    p.setTransform(dpr, 0, 0, dpr, 0, 0);
    p.clearRect(0, 0, size, size);
    const shade = p.createRadialGradient(size * .34, size * .26, size * .05, cx, cy, size * .5);
    shade.addColorStop(0, "#3b6df0"); shade.addColorStop(.55, "#12369c"); shade.addColorStop(1, "#081b57");
    p.fillStyle = shade; p.beginPath(); p.arc(cx, cy, size * .485, 0, 7); p.fill();
    p.save(); p.clip();
    /* land: three strengths, stronger towards the middle */
    const w = Math.max(1.6, size * .0074) * Math.sqrt(zoom);
    for (const [lo, hi, a] of [[.02, .3, .28], [.3, .62, .6], [.62, 2, .95]]) {
      p.fillStyle = `rgba(207,221,255,${a})`; p.beginPath();
      for (const d of dots) {
        const z0 = d[0] * sl + d[2] * cl, z = d[1] * st + z0 * ct;
        if (z < lo || z >= hi) continue;
        const x = cx + (d[0] * cl - d[2] * sl) * r, y = cy - (d[1] * ct - z0 * st) * r, k = w * (.45 + .55 * z);
        if (k * dpr < 3.4) p.rect(x - k * .44, y - k * .44, k * .88, k * .88); else { p.moveTo(x + k / 2, y); p.arc(x, y, k / 2, 0, 6.3); }
      }
      p.fill();
    }
    p.restore();
  };
  const draw = t => {
    raf = 0;
    if (!seen) return;
    const trip = trips[now];
    if (!held && !drag && t - since > 4200) pick((now + 1) % trips.length);
    const was = [lon, lat, zoom];
    if (!drag) {
      const ease = calm ? 1 : .045, turn = ((trip.lon - lon + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      lon += turn * ease; lat += (trip.lat - lat) * ease; zoom += (trip.zoom - zoom) * ease;
    }
    const r = size * .485 * zoom, cx = size / 2, cy = size / 2, cl = Math.cos(lon), sl = Math.sin(lon), ct = Math.cos(lat), st = Math.sin(lat);
    const put = v => { const x = v[0] * cl - v[2] * sl, z0 = v[0] * sl + v[2] * cl; return [cx + x * r, cy - (v[1] * ct - z0 * st) * r, v[1] * st + z0 * ct]; };
    /* the ball and its land are drawn on a sheet of their own, and only again while the globe turns */
    const still = sheet.width === cv.width && Math.abs(lon - was[0]) + Math.abs(lat - was[1]) + Math.abs(zoom - was[2]) < .0005 && !drag;
    if (!still) paint(r, cx, cy, cl, sl, ct, st);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(sheet, 0, 0);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.lineCap = "round";
    /* a place is marked by a small plane, and its name if it is the start or the end of the trip */
    const fly = (x, y, turn, s, colour) => { g.save(); g.translate(x, y); g.rotate(turn); g.scale(s / 24, s / 24); g.translate(-12, -12); g.fillStyle = colour; g.fill(PLANE); g.restore(); };
    const sign = (x, y, name, main, above) => {
      const fs = Math.max(13, size * .042); g.font = `600 ${fs}px "Satoshi","Segoe UI",sans-serif`;
      const tw = g.measureText(name).width + fs * 1.3, ty = y + (above ? -fs * 2.35 : fs * .75), tx = Math.max(size * .04, Math.min(size * .96 - tw, x - tw / 2));
      g.fillStyle = main ? "#9fe8c9" : "#fff"; g.beginPath(); g.roundRect(tx, ty, tw, fs * 1.6, fs * .8); g.fill();
      g.fillStyle = "#06281f"; g.textBaseline = "middle"; g.fillText(name, tx + fs * .65, ty + fs * .84);
    };
    const seenAt = v => { const q = put(v); return q[2] > .05 && Math.hypot(q[0] - cx, q[1] - cy) < size * .47 && q; };
    let top = null;
    const trace = (path, n, hide) => { g.beginPath(); let pen = false; for (let k = 0; k <= n; k++) { const [x, y, z] = put(path[k]); if (z < 0 && (hide || Math.hypot(x - cx, y - cy) < r)) { pen = false; continue; } if (pen) g.lineTo(x, y); else g.moveTo(x, y); pen = true; } g.stroke(); };
    /* the others stay on the ground and come in softly once the globe has turned */
    g.save(); g.beginPath(); g.arc(cx, cy, size * .485, 0, 7); g.clip(); g.globalAlpha = calm ? 1 : Math.min(1, Math.max(0, (t - since - 500) / 900));
    trip.beside.forEach(tr => {
      const end = seenAt(tr.to); if (!end) return;
      const before = put(tr.ground[37]), turn = Math.atan2(end[1] - before[1], end[0] - before[0]), s = Math.max(10, size * .036);
      g.strokeStyle = "rgba(255,255,255,.26)"; g.lineWidth = Math.max(1, size * .0028); g.setLineDash([size * .008, size * .016]); trace(tr.ground, 38, true); g.setLineDash([]);
      fly(end[0], end[1], turn, s, "rgba(255,255,255,.8)");
    });
    g.restore();
    { const grow = calm ? 1 : Math.min(1, Math.max(0, (t - since - 350) / 1100)), end = seenAt(trip.to);
      g.strokeStyle = "#9fe8c9"; g.lineWidth = Math.max(2, size * .0075); g.lineJoin = "round"; trace(trip.path, Math.round(64 * grow));
      const q = calm ? 32 : grow < 1 ? 64 * grow : (1 - Math.cos(Math.min(1, ((t - since - 1450) / 2600) % 1.25) * Math.PI)) * 32, k = Math.min(63, Math.floor(q)), a = put(trip.path[k]), b = put(trip.path[k + 1]), f = q - k;
      top = { end, at: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], turn: Math.atan2(b[1] - a[1], b[0] - a[0]), front: a[2] > 0, name: spot(trip.c) }; }
    /* a ring where the route starts and where it ends */
    const ring = q => { g.fillStyle = "#0b2a6e"; g.strokeStyle = "#fff"; g.lineWidth = Math.max(2, size * .007); g.beginPath(); g.arc(q[0], q[1], Math.max(3.5, size * .0125), 0, 7); g.fill(); g.stroke(); };
    const h0 = seenAt(home);
    if (h0) { ring(h0); sign(h0[0], h0[1], "Sri Lanka", true); }
    if (top.end) { ring(top.end); sign(top.end[0], top.end[1], top.name, false, h0 && h0[1] > top.end[1] && Math.hypot(h0[0] - top.end[0], h0[1] - top.end[1]) < size * .24); }
    if (top.front) fly(top.at[0], top.at[1], top.turn, Math.max(22, size * .1), "#fff");
    if (!calm || Math.abs(zoom - trip.zoom) > .01) raf = requestAnimationFrame(draw);
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const fitGlobe = () => { size = cv.clientWidth; dpr = Math.min(devicePixelRatio || 1, 1.6); cv.width = cv.height = size * dpr; go(); };
  new ResizeObserver(fitGlobe).observe(cv);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) { since = performance.now(); go(); } }).observe(cv);
  /* it can be turned by hand */
  cv.onpointerdown = e => { drag = { x: e.clientX, y: e.clientY, lon, lat }; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (!drag) return; const k = 2.2 / size / zoom; lon = drag.lon - (e.clientX - drag.x) * k; lat = Math.max(-1, Math.min(1, drag.lat + (e.clientY - drag.y) * k)); };
  cv.onpointerup = cv.onpointercancel = () => { drag = null; since = performance.now(); };
}

/* Every page: rest the mouse on a part and the counsellor says what it is about. The first line that fits the part, or what is around it, counts.
   The lines of the home page are written here. On the other pages she reads the words that stand in the part, cut to a short line. On a touch screen a tap on words does the same */
if (!document.documentElement.classList.contains("look")) {
  /* the words inside x, or inside the first `q` in it */
  const read = (x, q) => { const el = q ? $(q, x) : x; if (!el) return ""; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), out = []; while (w.nextNode()) if (!w.currentNode.parentElement.closest("svg, option, [hidden], .sr, .huge")) out.push(w.currentNode.data); return out.join(" ").replace(/\s+/g, " ").replace(/ ([.,:;!?)])/g, "$1").replace(/([(]) /g, "$1").trim(); };
  /* whole sentences, up to about `max` letters. A longer one ends at a comma, or is left out */
  const cut = (t, max = 120) => {
    let out = ""; for (const p of t.match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?](?=\S)[^.!?]*)*[.!?]*/g) || []) { if (out && (out + p).length > max) break; out += p; }
    if (out.length > max + 15) { const c = out.slice(0, max), k = Math.max(c.lastIndexOf(","), c.lastIndexOf("\u2014")); out = k > 50 && !/\b(a|an|the|and|or) [\w-]+$/.test(c.slice(0, k)) ? c.slice(0, k) : out.length < 170 ? out : ""; }
    return out.trim();
  };
  const stop = t => t && t.replace(/[\s:,;\u2014]+$/, "").replace(/([^.!?])$/, "$1."), line = (...all) => all.map(x => stop(String(x || "").trim())).filter(Boolean).join(" ");
  const names = (list, n = 3) => { const all = [...list].map(x => read(x).replace(/[.;,]+$/, "")).filter(Boolean), a = all.slice(0, n); if (a.some(x => x.length > 32)) return cut(a.join(". "), 130); return all.length > n ? `${a.join(", ")} and more` : a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || ""; };
  const price = x => { const p = [...x.querySelectorAll(".fee-line > span")].map(y => read(y)); return p.length ? p.join(", ") : ""; };
  const pack = (head, q) => x => line(read(x, head), cut(q ? read(x, q) : read(x).replace(read(x, head), "").trim()));
  const the = n => /^(United|Netherlands|Philippines)/.test(n) ? `the ${n}` : n;
  const READ = [
    [".course", x => { const c = x.course; return line(`${c.name}${c.university ? ` at ${c.university}` : ""}, ${whereOf(c)}`, `${levelOf(c)}${c.time ? `, ${c.time}` : ""}`); }],
    [".kind", x => line(read(x, ".about > b"), cut($(".ticked", x) ? names($$(".ticked > span", x), 4) : read(x, ".about > span:not(.fee-line, .whose)")), price(x))],
    [".titles li", x => line(read(x, "b"), names($$(".ticked > span", x), 3), price(x))],
    [".top-uni", x => line(`${read(x, "h3")}, ${read(x, ".head p")}`, `Courses such as ${names($$("li b", x))}`)],
    [".lands a", x => `Study in ${the(read(x, "span"))}.`],
    [".medic a:not(.else)", x => `Study medicine in ${the(read(x, "span"))}.`],
    [".medic .else", "There are more countries. Ask us about them."],
    [".top-lands :is(button, a)", x => `See universities in ${the(read(x, "span"))}.`],
    ["#india-list li", x => line(`In ${$("h3", x).firstChild.data.trim()} you can choose ${names($$("button", x), 9)}`)],
    [".kinds > a", x => line(read(x, "h2"), read(x, "p"))],
    [".post", x => { const who = $$("img", x).map(y => TEAM[y.src.match(/([a-z]+)-300/)?.[1]]?.name).filter(Boolean), arm = x.closest(".arm"); return line(who.length ? `${read(x, "b")}: ${who.join(" and ")}` : read(x, "b"), !who.length && arm ? read(arm, "h3") : ""); }],
    [".arm h3", x => line(read(x), names($$(".post b", x.parentElement), 4))],
    [".pass", x => line(...$$(".flap", x).map(y => { const d = document.createElement("i"); d.innerHTML = y.dataset.now || ""; return read(d); }))],
    [".seeker, .course-list .tools", () => read($("#main"), ".finder .lead")],
    [".batch", x => line(read(x, "h3"), $$("dl > div", x).slice(0, 3).map(d => `${read(d, "dt")}: ${read(d, "dd")}`).join(", "), read(x, ".cost").replace(/^Pricing (\d+)\$/, "The price is $1 dollars"))],
    [".facts-row > div, .facts > div", x => { const k = read(x, "dt"); return line(k, $(".fee-line", x) ? [...x.querySelectorAll(".fee-line > span")].map(y => read(y)).join(", ") : read(x, "dd")); }],
    [".fives > li", x => line(read(x, "h4"), cut(read(x, "div + div > p")), price(x))],
    [".climbs > li", x => line(read(x, "h4"), names($$("li", x), 4))],
    [".know > div", pack("dt", "dd")],
    [".per-one, .ask-five", x => line(read(x).match(/^.*?Price of each course/)?.[0], price(x))],
    [".intro", x => line(read(x, "h1"), cut(read(x, ".lead")))],
    [".mini-lead, .list-head", x => cut(read(x, "p") || read(x))],
    [".book .page", x => { const b = x.closest(".book"); return line(read(b, "h3"), cut(read(b, ".page > p:not(.at)"))); }],
    [".spine", x => line(read(x, "b"))],
    ["#steps li", x => `Step ${[...x.parentElement.children].indexOf(x) + 1}. ${line(read(x))}`],
    [".drop", x => line(read(x, "h3"), read(x, "small"))],
    ["#abroad", "Tell us your name, email and phone number."],
    ["#student", "Fill in this form and add your photos. They go to our academy."],
    ["#application .field", x => line(read(x, "label"), read(x, "small"))],
    [".faq details", x => line(read(x, "summary"), cut(read(x, "p")))],
    [".mark, .aids li, .path li, .three-steps li, .tile, .why li, .sheet > div, .credits dl > div", x => { const h = $("h3, h4, b, dt", x); return h ? line(read(h), cut(read(x).replace(read(h), "").trim())) : cut(line(read(x))); }],
    [".toolset", x => line("Tools you use", names($$("li", x), 4))],
    [".within section", x => line(read(x, "h3"), $("h4", x) ? names($$("h4", x), 4) : $("li", x) ? names($$("li", x), 3) : $("dt", x) ? names($$("dt", x), 3) : cut(read(x, "p")))],
    [".write-us", x => line(read(x))],
    [".panel", x => line(read(x, "h2, h3"), cut(read(x, ".says > p:not(.tags):not(.program):not(.under)")))],
    [".ask", () => "Ask us anything on WhatsApp, or give us a call."],
    [".route", x => line(read(x, "h2") || read(document, "#main h1"))],
    [".top", x => line(read(x, "h1"), read(x, ".under-title"), cut(read(x, ".lead")))],
    [".about-in", x => cut(read(x, ".lead") || read(x, "p")) || line(read(x, "h2"))],
    ["#main .sec, #main .finder, #main .programs, #main .band", x => line(read(x, "h2"), cut(read(x, ".lead, h2 + p")))]
  ];
  const SAYS = page !== "index.html" ? READ : [
    [".mark", x => { const t = $("p", x).textContent; return t === "University Grants Commission, Sri Lanka" ? "This opens the website of the University Grants Commission of Sri Lanka." : t; }],
    [".step", x => { const l = STEPS[[...x.parentNode.children].indexOf(x)]; return `${l.name}. It takes ${l.time}. ${l.focus}`; }],
    ["#services li", x => `Service ${[...x.parentNode.children].indexOf(x) + 1}: ${x.textContent}.`],
    [".faq details", x => `${$("summary", x).textContent} ${$("p", x).textContent}`],
    [".routes .yes", "With three A/L passes you can go straight to your degree."],
    [".routes .no", "No A/L yet? Take a bridge course first, and then start your degree."],
    [".offer .fact", "We have more than 155 degree programs."],
    [".hero", "Welcome to The Pacific Kalvin Academy. Join today, and unlock your dream tomorrow."],
    [".deck .panel:nth-child(1)", "This is our own academy in Sri Lanka. We offer bridge courses, certificates, diplomas and Mini Master's programs."],
    [".deck .panel:nth-child(2)", "Take your degree in India. You can choose from eight universities there."],
    [".deck .panel:nth-child(3)", "Study abroad. You can choose from more than 150 countries and 30,000 universities."],
    [".deck .panel:nth-child(4)", "Study MBBS abroad. You can choose human or veterinary medicine in Russia, China, Georgia and many more countries."],
    [".deck .panel:nth-child(5)", "This is our IELTS training. Choose four weeks, or six Saturdays."],
    ["#places", "Here are the ways to start with us."],
    [".upto", "You can get a scholarship of up to 100% of your tuition fee. Ask us about it."],
    [".gift", "Our service is 100% free for you. It is sponsored by Ganesh Ullam Charity."],
    [".help-list", "We help you with admission, visa, costs, scholarships, flight tickets and accommodation."],
    ["#entry", "With three A/L passes, you can start a degree."],
    [".earth", () => { const b = $("#now b"); return `You can study abroad from Sri Lanka.${b ? ` The plane is flying to ${/^(United|Netherlands)/.test(b.textContent) ? "the " : ""}${b.textContent} now.` : ""}`; }],
    [".slot", x => { const c = LANDS.find(l => l.name === $("b", x).textContent); return `The usual intake for ${/^(United|Netherlands)/.test(c.name) ? "the " : ""}${c.name} is ${monthsOf(c)}.`; }],
    ["#intake", "Here you can see in which month universities take new students. Move along the months."],
    [".certs", "Our academy is recognized and certified in international student counseling."],
    ["#recognition", "Here are our accreditations and recognitions."],
    [".tile.chat", "Talk to our counsellors, Kusala and Dilushani, before you choose."],
    [".rise-card", "Climb one level at a time, from a certificate to a Ph.D. Point at a step, and I will explain it."],
    ["#services", "These are the services The Pacific Kalvin Academy provides to students, from registration to campus admissions."],
    [".company", "You won't study alone. Our counsellors are here for you."],
    [".ask", "Ask us anything on WhatsApp, or give us a call."]
  ].filter(([q]) => $(q));
  const find = el => { if (!el.closest?.("#uni-rows, dialog, .loader")) for (let n = el; n && n.id !== "main" && n !== document.body; n = n.parentElement) { const f = SAYS.find(([q]) => n.matches?.(q)); if (f) return [n, f[1]]; } return [null]; };
  /* each part once in a while, not every time the mouse passes */
  const told = new WeakMap(), say = (el, text, again) => { const t = performance.now(); if (t - (told.get(el) ?? -1e9) < again) return; const words = typeof text === "function" ? text(el) : text; if (words && window.girl?.tell?.(words)) told.set(el, t); };
  let now = null, wait = 0, last = null;
  addEventListener("pointerover", e => {
    if (e.pointerType !== "mouse" || e.target === last) return; last = e.target;
    const [el, text] = find(last);
    if (el === now) return;
    if (now) window.girl?.hush?.();
    now = el; clearTimeout(wait);
    if (el) wait = setTimeout(() => say(el, text, 40000), 550);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { clearTimeout(wait); now = last = null; window.girl?.hush?.(); });
  /* a tap on something that opens or moves only does that */
  addEventListener("click", e => { if (e.pointerType !== "touch" || e.defaultPrevented || e.target.closest("a, button, input, select, textarea, label, summary, canvas, .girl, .agent, .panel:not(.aid), .atlas, .reel")) return; const [el, text] = find(e.target); if (el) say(el, text, 4000); });
}

/* The wave of light at the top of every page: a bundle of fine bright lines in a blue glow, crossed by a softer dark green one.
   Drawn by the graphics chip, only while it can be seen. Where that is not possible, the page keeps a still glow from the style sheet */
/* it starts right after the page has been shown, so that it does not hold the page up */
if ($("#ribbon")) requestAnimationFrame(() => setTimeout(() => {
  const cv = $("#ribbon"); if (!cv) return; const gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  const page = cv.parentNode.classList.contains("top");
  const FRAG = `precision highp float; uniform vec2 size; uniform float t, dark, tall; uniform vec4 hand;
    float g(float d, float w) { return exp(-d * d / (w * w)); }
    void main() {
      vec2 p = gl_FragCoord.xy / size; float x = p.x, y = 1. - p.y;
      /* near the pointer the lines part, ripple and follow its movement. hand: place, strength and speed */
      vec2 v = vec2((x - hand.x) * size.x / size.y, y - hand.y); float r = length(v), f = hand.z * exp(-r * r / .034), near = hand.z * exp(-r * r / .012);
      y -= v.y * f * .5 - f * .011 * sin(r * 62. - t * 7.) + hand.w * f;
      if (tall > .5) x = .22 + x * .78;
      float px = 1.3 / size.y;
      float mid = .52 + .105 * cos((x - .66) * 9.1 + .25 * sin(t * .5)) + .018 * sin(x * 5. - t * .7);
      float wide = .014 + .034 * smoothstep(.34, .5, x) - .018 * g(x - .67, .1) + .075 * smoothstep(.68, 1.05, x);
      float in1 = smoothstep(.3, .52, x), d = y - mid;
      float body = g(d, wide * 1.15) * in1, halo = g(d, .07 + wide * 1.9) * smoothstep(.26, .72, x);
      float lines = 0.;
      for (int i = 0; i < 9; i++) {
        float k = float(i) / 8. - .5;
        float at = mid + k * wide * 1.9 + .010 * sin(x * (7. + k * 5.) + t * (.8 + k * .5) + k * 9.);
        float w = max(px, .0016 + .0016 * sin(k * 20. + t * .6 + x * 4.));
        lines += (.45 + .4 * sin(k * 14. + t)) * g(y - at, w);
        lines += .16 * g(y - at, w * 5.);
      }
      lines = clamp(lines * (1. + f * .9), 0., 1.) * in1;
      float mid2 = .80 - .115 * cos((x - .66) * 6.6 - .2 * sin(t * .45)) + .012 * sin(x * 6. + t * .6);
      float in2 = smoothstep(.3, .6, x), w2 = .02 + .06 * smoothstep(.6, 1., x);
      float soft = (g(y - mid2, w2 * 1.6) * .75 + g(y - mid2 + w2 * .7, .010) * .5 + g(y - mid2 - w2 * .6, .007) * .45) * in2;
      float flare = g(y - .665, .006 + .012 * g(x - .66, .2)) * g(x - .68, .22) * .55;
      vec3 blue = mix(vec3(.25, .50, 1.), vec3(.09, .30, .86), smoothstep(.62, 1., x));
      vec3 sky = vec3(.48, .67, 1.), green = mix(vec3(.12, .68, .48), vec3(.05, .40, .30), smoothstep(.6, 1., x));
      float a = 0.; vec3 c = vec3(0.);
      float q = halo * mix(.42, .5, dark); c = sky * q; a = q;
      q = soft * .8; c = green * q + c * (1. - q); a = q + a * (1. - q);
      q = clamp(body * (1. + f * .35), 0., 1.) * mix(.62, .92, smoothstep(.6, .95, x)); c = blue * q + c * (1. - q); a = q + a * (1. - q);
      q = max(lines * .92, flare); c = vec3(.95, .985, 1.) * q + c * (1. - q); a = q + a * (1. - q);
      float glow = near * .24 * clamp(halo + soft + body, 0., 1.) + f * .10; c += vec3(.55, .85, 1.) * glow; a = min(1., a + glow);
      gl_FragColor = vec4(min(c, vec3(1.)), a);
    }`;
  const make = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s; };
  let prog = null;
  const build = () => {
    prog = gl.createProgram();
    gl.attachShader(prog, make(gl.VERTEX_SHADER, "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }")); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { prog = null; return; }
    gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  };
  if (gl) build();
  if (!prog) cv.classList.add("still");
  else {
    const u = Object.fromEntries(["size", "t", "dark", "tall", "hand"].map(n => [n, gl.getUniformLocation(prog, n)]));
    let seen = false, raf = 0, last = 0, t = 3, slow = 0, frames = 0, k = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.5 : 1);
    const size = () => { cv.width = Math.max(2, Math.round(cv.clientWidth * k)); cv.height = Math.max(2, Math.round(cv.clientHeight * k)); gl.viewport(0, 0, cv.width, cv.height); go(); };
    /* the hand of the visitor on the wave: it eases in, trails a little and lets go gently */
    const at = { x: .7, y: .5, tx: .7, ty: .5, s: 0, ts: 0, v: 0, off: 0 };
    const touch = (x, y) => { const b = cv.getBoundingClientRect(), a = (x - b.left) / b.width, c = (y - b.top) / b.height; if (c < 0 || c > 1) { at.ts = 0; return; } if (at.s < .03) { at.x = a; at.y = c; } at.tx = a; at.ty = c; at.ts = 1; };
    addEventListener("pointermove", e => { if (seen && e.pointerType === "mouse") touch(e.clientX, e.clientY); }, { passive: true });
    const finger = e => { if (seen) { touch(e.touches[0].clientX, e.touches[0].clientY); clearTimeout(at.off); at.off = setTimeout(() => { at.ts = 0; }, 900); } };
    addEventListener("touchstart", finger, { passive: true }); addEventListener("touchmove", finger, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { at.ts = 0; });
    const draw = now => {
      raf = 0; if (gl.isContextLost()) return;
      const dt = now - last; last = now; t += Math.min(50, dt) * .001;
      const e = 1 - Math.pow(.87, Math.min(50, dt) / 16.7), oy = at.y; at.x += (at.tx - at.x) * e; at.y += (at.ty - at.y) * e; at.s += (at.ts - at.s) * e * .55; at.v += (Math.max(-.09, Math.min(.09, (at.y - oy) * 4)) - at.v) * e;
      /* a slow computer gets a softer, cheaper picture */
      if (dt < 400 && ++frames > 20) { slow += dt > 28 ? 1 : -1; slow = Math.max(0, slow); if (slow > 24 && k > .5) { k *= .7; slow = 0; frames = 0; size(); } }
      gl.uniform2f(u.size, cv.width, cv.height); gl.uniform1f(u.t, t); gl.uniform4f(u.hand, at.x, at.y, at.s, at.v); gl.uniform1f(u.dark, document.documentElement.classList.contains("dark") ? 1 : 0); gl.uniform1f(u.tall, cv.width < cv.height * 1.05 ? 1 : 0);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (seen && !calm) go();
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
    new ResizeObserver(size).observe(cv);
    new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) go(); }).observe(cv);
    cv.addEventListener("webglcontextlost", e => e.preventDefault()); cv.addEventListener("webglcontextrestored", () => { build(); if (prog) { for (const n in u) u[n] = gl.getUniformLocation(prog, n); size(); } });
  }
}));
/* the time in Sri Lanka */
if ($("#clock")) {
  const c = $("#clock"), f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", hour: "2-digit", minute: "2-digit", second: "2-digit" }), tick = () => { c.textContent = f.format(new Date()); };
  tick(); setInterval(tick, 1000);
}
$$("[data-own]").forEach(x => { x.textContent = SITE.ownCourses; });
const usd = n => `USD\u00a0${n.toLocaleString("en-US")}`, lines = all => `<span class="fee-line">${all.map(([k, v]) => `<span>${k} <strong>${v}</strong></span>`).join("")}</span>`, bothPrices = p => lines([["Online", usd(p[0])], ["Physical", usd(p[1])]]);
/* a fact with more than one value: a short name on the left, its value on the right */
const factOf = v => {
  let m;
  if (m = /^(.+?) a day, (.+) in total$/.exec(v)) return lines([["Per day", m[1]], ["In total", m[2]]]);
  if (m = /^(.+) in total$/.exec(v)) return lines([["In total", m[1]]]);
  if (m = /^(.+?) \((.+?)\) or (.+?) \((.+?)\)$/.exec(v)) return lines([[m[2], m[1]], [m[4], m[3]]].map(([k, x]) => [k[0].toUpperCase() + k.slice(1), x]));
  if (m = /^(\d+) modules, (\d+) lessons \| Level: (.+?) \| Language: (.+)$/.exec(v)) return lines([["Modules", m[1]], ["Lessons", m[2]], ["Level", m[3][0].toUpperCase() + m[3].slice(1)], ["Language", m[4]]]);
  if (m = /^(\d+ courses), (\d+) in each level$/.exec(v)) return lines([["In total", m[1]], ["In each level", `${m[2]} courses`]]);
  return v;
};
/* the tools of a course: each product with its own logo, anything general with a line drawing */
const LOGOS = { "Excel": "excel.svg", "Google Sheets": "sheets.svg", "Power BI": "powerbi.svg", "Microsoft Teams": "teams.svg", "Microsoft Project": "project.svg", "Slack": "slack.svg", "Figma": "figma.svg", "Adobe XD": "xd.svg", "TensorFlow": "tensorflow.svg", "Scikit-learn": "scikit.svg", "ChatGPT": "chatgpt.svg", "VeraCrypt": "veracrypt.svg", "Google Workspace": "google.svg", "Zoom": "zoom.svg", "Trello": "trello.svg", "Asana": "asana.svg", "Jira": "jira.svg", "Avast": "avast.svg", "Norton": "norton.svg", "LastPass": "lastpass.svg", "Mint": "mint.png", "YNAB": "ynab.png", "UserTesting": "usertesting.png", "Maze": "maze.png" };
const DRAWN = [[/test/i, "M9 4h6v3H9zM15 5.500h3V20H6V5.500h3M9 13.500l2 2 4-4"], [/case|role/i, "M4 5h12v8H9l-4 3v-3H4zM19 9h1v8h-1v3l-4-3h-4"], [/journal/i, "M6 4h12v16H6zM9 4v16M12 9h3M12 12.500h3"], [/calculator/i, "M6 3.500h12v17H6zM9 7h6v3H9zM9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01M15 17h.01"], [/spreadsheet/i, "M4 5h16v14H4zM4 10h16M4 14.500h16M10 5v14"], [/./, "M12 4a8 8 0 1 1-8 8M4 12a8 8 0 0 1 3-6.200M4 5h3.500v3.500M12 8v4l3 2"]];
const toolList = t => {
  const all = t.split(" | ").map(x => [x, Object.keys(LOGOS).filter(k => x.includes(k)).sort((a, b) => x.indexOf(a) - x.indexOf(b))]);
  return `<ul class="plain toolset">${all.map(([x, have]) => `<li><span class="brands">${have.length ? have.map(k => `<i><img src="assets/tools/${LOGOS[k]}" alt="" loading="lazy"></i>`).join("") : `<i class="drawn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${DRAWN.find(d => d[0].test(x))[1]}"/></svg></i>`}</span><span>${x}</span></li>`).join("")}</ul>`;
};
/* rows of boxes that always fill the width: 7 becomes 4 and 3, 11 becomes 4, 4 and 3 */
const evenRows = root => $$(".topics", root).forEach(box => {
  const n = box.children.length, c = n < 6 ? n : n === 6 || n === 9 ? 3 : n % 5 === 0 ? 5 : 4, last = n % c || c;
  let t = c; while (t % last) t += c;
  box.style.setProperty("--t", t);
  [...box.children].forEach((x, i) => x.style.setProperty("--s", i >= n - last ? t / last : t / c));
});
/* The TPK Academy page: the categories, each with its own page */
/* the logo without a ground: `plain` in its own colours for a light picture, `bright` for a photo, and both for the page, which shows the one that suits its colours */
const chip = (...looks) => looks.map(x => `<img class="tpk-chip ${x}" src="assets/img/logo-clear${x === "bright" ? "-light" : ""}.webp" alt="The Pacific Kalvin Academy" width="480" height="214">`).join("");
/* the card of a category */
const kindCard = (g, i, price = "") => `<a class="kind" style="--i:${i % 4}" href="${academyUrl(g)}"><span class="cover"><img src="assets/courses/${g.id}.webp" alt="" width="1000" height="667" loading="lazy">${chip("bright")}</span><span class="about"><b>${g.name}</b><span>${g.about}</span><span class="whose"><img src="assets/img/aies.webp" alt="" width="392" height="392" loading="lazy"><span>Awarded by American Institute of Extended Studies</span></span>${price}<em class="btn">${g.open}</em></span></a>`;
if ($("#programs")) {
  const first = PROGRAMS.groups.filter(g => g.price), own = PROGRAMS.main.map((m, k) => { const g = PROGRAMS.groups.find(g => g.list.some(c => c.name === m.name)), c = g.list.find(c => c.name === m.name);
    return `<a class="kind one" style="--i:${(first.length + k) % 4}" href="${academyUrl(g, c)}"><span class="cover"><img src="assets/courses/${slug(c)}.webp" alt="" width="1000" height="667" loading="lazy">${chip("bright")}</span><span class="about"><b>${c.name}</b><span class="ticked">${m.facts.map(x => `<span>${x}</span>`).join("")}</span>${bothPrices(c.price)}<em class="btn">See details</em></span></a>`; });
  $("#programs").innerHTML = `<h2>Choose a program</h2><div class="trio shown">${first.map((g, i) => kindCard(g, i, bothPrices(g.price))).join("")}${own.join("")}</div>`;
}
/* The page of a category, and the page of one course */
if ($("#program")) {
  const box = $("#program"), [g, c] = placeOf(query.get("program"), query.get("course"));
  if (!g) location.replace("tpk-academy.html"); else mainAddress(academyUrl(g, c));
  const back = (url, text) => `<a class="way-back" href="${url}">${text}</a>`;
  const rows = (t, tag = "ul") => `<${tag}>${t.split(" | ").map(x => `<li>${x}</li>`).join("")}</${tag}>`;
  /* the picture of a course, or a cover with its short name */
  const cover = (c, lazy = "") => `<img src="assets/courses/${slug(c)}.webp" alt="" width="1000" height="667"${lazy}>`;
  const sumOf = (g, c) => { const p = c.price || g.price; return p ? bothPrices(p) : ""; };
  /* the application form to fill in, for Certificate Courses, Professional Diplomas and Mini Master's and the courses in them */
  const formFile = '<a class="btn line" href="assets/files/AIES-Student-Application-2027.pdf" download>Download application form</a>';
  /* the short facts on a course card */
  const factsOf = (g, c) => { const d = DETAILS[g.id][slug(c)] || {}; if (d.card) return d.card;
    return (g.id === "certificates" ? ["2 weeks", d.facts ? d.facts.split(" | ")[0] : (d.hours || "14 to 28 hours of study in total").replace(/^.*?, /, ""), "Professional Certificate of Completion"]
      : g.id === "diplomas" ? ["4 levels, from Foundation to Professional", "20 courses, 5 in each level", d.time]
      : ["5 advanced courses", d.area, "At least one year of work experience"]).filter(Boolean); };
  /* the details of a course with its own price */
  const pairs = all => all && `<dl class="know">${all.map(([k, v]) => `<div><dt>${k}</dt>${v ? `<dd>${v}</dd>` : ""}</div>`).join("")}</dl>`, items = (all, k) => all && `<ul class="${k}">${all.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const plainOf = (g, c, d) => { const part = (title, html) => html ? `<section><h3>${title}</h3>${html}</section>` : "", mixed = (all, k) => all && (Array.isArray(all[0]) ? pairs(all) : items(all, k));
    return `<dl class="facts-row">${d.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${factOf(v)}</dd></div>`).join("")}${sumOf(g, c) && `<div><dt>Price</dt><dd>${sumOf(g, c)}</dd></div>`}</dl>
      ${part("What you learn", (d.learn || d.modules) && `${d.intro ? `<p class="before">${d.intro}</p>` : ""}${items(d.learn, "able") || pairs(d.modules)}`)}
      ${part("What you will be able to do", mixed(d.can, "able"))}
      ${part("What you need", pairs(d.need))}
      ${part("Who it is for", items(d.who, "able"))}
      ${part("How you are graded", d.test && `<p>${d.test}.</p>`)}
      ${part("Why take this course", pairs(d.why))}
      ${part("Where it can take you", mixed(d.jobs, "topics"))}
      ${part("When you finish", pairs(d.next) || items(d.after, "plain"))}
      ${part("Questions and answers", pairs(d.faq))}`; };
  const read = (g, c) => {
    const full = g.id === "certificates" ? c.name : g.pre + c.name;
    /* the details of the course, in DETAILS */
    const d = DETAILS[g.id][slug(c)] || {}, short = g.id === "certificates", mini = g.id === "mini-masters", part = (title, html) => html ? `<section><h3>${title}</h3>${html}</section>` : "", list = (t, k) => t ? rows(t).replace("<ul", `<ul class="${k}"`) : "";
    const priced = () => {
    const coded = (t, codes) => { const k = (codes || "").split(" "); return `<ul>${t.split(" | ").map((x, i) => `<li>${x}${k[i] ? `<small>${k[i]}</small>` : ""}</li>`).join("")}</ul>`; };
    const steps = (all, k) => `<ol class="climbs ${k}">${all.map(([n, t, note], i) => `<li style="--i:${i}"><h4>${n}</h4>${note ? `<p>${note}</p>` : ""}${t}</li>`).join("")}</ol>`;
    const facts = short ? [["Length", "2 weeks"], ["Study time", d.hours || "1 to 2 hours a day, 14 to 28 hours in total"], ["You receive", "Professional Certificate of Completion"], ...(d.facts ? [["In the course", d.facts]] : [])] : mini ? [["Courses", "5 advanced courses"], ["Subject", d.area], ["You need", "At least one year of work experience in the field"], ["You receive", "Mini Master's credential, not a degree"]] : [["Levels", "4 levels, one after the other"], ["Courses", "20 courses, 5 in each level"], ...(d.time ? [["Length", d.time]] : []), ["You receive", "Professional Diploma, not a degree"]];
    const one = g.each && `<p class="per-one">Price of each course ${bothPrices(g.each)}</p>`, five = d.five && `<ol class="fives">${c.mini.split(" | ").map((n, i) => { const x = d.five[i]; return `<li><div><h4>${n}</h4><small>${d.codes.split(" ")[i]}</small>${bothPrices(g.each)}</div><div><p>${x.over}</p>${list(x.can, "able")}<p class="use"><strong>Useful for:</strong> ${x.where.split(" | ").map((w, k) => k ? w[0].toLowerCase() + w.slice(1) : w).join(", ")}.</p></div></li>`; }).join("")}</ol>`;
    const taught = five || (d.weeks ? steps(d.weeks.map((t, i) => [`${d.parts || "Week"} ${i + 1}`, rows(t)]), "pair") : d.modules ? steps(d.modules.map(([n, t], i) => [`${i + 1}. ${n}`, rows(t)]), "trios") : g.id === "diplomas" ? steps([["Foundation Diploma", coded(FOUNDATION, "ENG101 MATH201 PSY201 POL101 CS101"), "General studies. These courses are optional support."], ["Diploma", coded(c.levels[0], d.codes?.[0]), "Finish all five to move up."], ["Advanced Diploma", coded(c.levels[1], d.codes?.[1]), "Finish all five to move up."], ["Professional Diploma", coded(c.levels[2], d.codes?.[2]), "Finish all five to complete the program."]], "") + one : `${list(d.topics, "topics")}<p class="ask-five">The program has 5 advanced courses. Price of each course ${bothPrices(g.each)}<a class="btn line" target="_blank" rel="noopener" href="${waLink(`Hello, please send me the five courses of ${full} at TPK Academy.`)}">Ask for the list of the five courses on WhatsApp</a></p>`);
    const jobs = "You can try virtual job simulations through The Forage. They copy real tasks from a workplace.", after = short ? ["You receive your certificate when you have met all the course requirements.", jobs] : mini ? ["You receive your credential when you have completed all five courses.", jobs] : ["You can go on to a Mini Master's program.", jobs];
    return `<dl class="facts-row">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${factOf(v)}</dd></div>`).join("")}${sumOf(g, c) && `<div><dt>Price</dt><dd>${sumOf(g, c)}</dd></div>`}</dl>
      ${part("What you will be able to do", list(d.can, "able"))}
      ${part(d.weeks ? "What you learn, week by week".replace(/, week by week/, d.parts ? ", module by module" : ", week by week") : d.modules ? "What you learn, module by module" : g.id === "diplomas" ? "Four levels, 20 courses" : c.mini ? "Five advanced courses" : "What the program covers", taught)}
      ${d.test || d.tools || d.need || d.who ? `<div class="duo-list">${part("How you are graded", list(d.test, "plain"))}${part("Tools you use", d.tools && toolList(d.tools))}${part("Who it is for", list(d.who, "plain"))}${part("What you need", d.need ? `<p>${d.need}.</p>` : "")}</div>` : ""}
      ${part("Where you can use it", list(d.where, "topics"))}
      ${part("When you finish", `<ul class="plain">${after.map(x => `<li>${x}</li>`).join("")}</ul>`)}`; };
    const inside = g.price ? priced() : plainOf(g, c, d);
    document.title = `${full} | TPK Academy`;
    box.innerHTML = `<div class="ways-back">${g.price ? back(academyUrl(g), g.name) : back("tpk-academy.html", "TPK Academy")}</div><div class="intro"><figure class="shaded">${cover(c)}${chip("bright")}</figure><div><h1>${full}</h1><p class="lead">${d.over || c.about}</p><p class="byline">At TPK Academy.</p><p class="acts"><a class="btn" href="apply.html?course=${encodeURIComponent(g.id === "certificates" ? g.pre + c.name : full)}">Apply for this course</a>${g.price ? formFile : ""}<a class="btn line" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about ${full} at TPK Academy.`)}">Ask on WhatsApp</a></p></div></div>
      <div class="within">${inside}</div>
      <div class="ways-back low">${g.price ? back(academyUrl(g), `All ${g.name}`) : ""}${back("tpk-academy.html", "TPK Academy")}</div>`;
    evenRows(box);
  };
  const lay = g => {
    document.title = `${g.name} | TPK Academy`; $("#program-name").textContent = g.name;
    $("#program-back").innerHTML = back("tpk-academy.html", "TPK Academy");
    box.innerHTML = `<div class="list-head"><span class="both">${chip("plain", "bright")}</span><p>${g.more}</p><span class="pair-btn"><a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about the ${g.name} at TPK Academy.`)}">Ask about these</a>${formFile}</span></div>
      ${g.id === "mini-masters" ? `<p class="mini-lead">${MINI_INFO.lead}</p><h2 class="mid">How a Mini Master's works</h2><ol class="three-steps">${MINI_INFO.steps.map(([n, t]) => `<li><h4>${n}</h4><p>${t}</p></li>`).join("")}</ol>` : ""}
      ${g.id === "mini-masters" ? `<h2 class="mid">All ${g.list.length} programs</h2>` : ""}<ul class="titles">${g.list.map((c, i) => `<li style="--i:${i}"><a href="${academyUrl(g, c)}">${cover(c, ' loading="lazy"')}<b>${c.name}</b><span class="ticked">${factsOf(g, c).map(x => `<span>${x}</span>`).join("")}</span>${sumOf(g, c)}<em>See details</em></a></li>`).join("")}</ul>
      ${g.id === "mini-masters" ? `<h2 class="mid">Good to know</h2><dl class="know">${MINI_INFO.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
      <div class="ways-back low">${back("tpk-academy.html", "TPK Academy")}</div>`;
  };
  if (c) { $(".top").remove(); box.classList.add("alone"); read(g, c); } else if (g) lay(g);
}

/* the panels on the home page: rows of real course names, moving slowly */
$$(".names").forEach(box => {
  const list = box.dataset.from === "ielts" ? IELTS : box.dataset.from === "programs" ? PROGRAMS.groups.flatMap(g => g.list.map(c => c.name)).filter((c, i, all) => all.indexOf(c) === i) : box.dataset.place ? [...new Set(COURSES.filter(c => c.place === box.dataset.place).map(c => c.name))] : LANDS.filter(c => !COURSES.some(x => x.place === spot(c))).map(c => c.name), n = +box.dataset.rows, per = Math.max(4, Math.ceil(list.length / n));
  box.innerHTML = Array.from({ length: n }, (_, i) => { const r = Array.from({ length: per }, (_, k) => list[(i * per + k) % list.length]); return `<div style="--i:${i}">${[...r, ...r, ...r, ...r].map(x => `<span>${x}</span>`).join("")}</div>`; }).join("");
});

$$(".big-logo").forEach(x => { x.innerHTML = `<span class="three grand">${solidLogo(false)}</span>`; new IntersectionObserver(all => all.forEach(e => x.classList.toggle("off", !e.isIntersecting))).observe(x); });

/* University logos: three rows that slide in turns to the left and to the right */
if ($("#uni-rows")) {
  const rows = [[], [], []];
  UNIS.forEach((u, i) => rows[i % 3].push(u));
  $("#uni-rows").innerHTML = rows.map((r, i) => { const one = r.map(([file, name, url]) => `<a href="${url}" target="_blank" rel="noopener" title="${name}"><img src="assets/unis/${file}.webp" alt="${name}, official website" decoding="async"></a>`).join(""); return `<div style="--i:${i}"><p>${one}</p><p aria-hidden="true">${one.replace(/alt="[^"]*"/g, 'alt="" ').replace(/<a /g, '<a tabindex="-1" ')}</p></div>`; }).join("");
}

/* The counsellor says the name of the university: when the mouse rests on its logo, when the logo is pressed or reached with the keyboard */
if ($("#uni-rows")) {
  const box = $("#uni-rows"), of = e => e.target.closest?.("a"), tell = a => window.girl?.meet(UNIS.find(u => u[2] === a.getAttribute("href"))[1], a.getBoundingClientRect().left + a.offsetWidth / 2); let over = null, wait = 0;
  box.addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || !e.movementX && !e.movementY) return; const a = of(e); if (a === over) return; over = a; clearTimeout(wait); if (a) wait = setTimeout(() => tell(a), 380); });
  box.addEventListener("pointerleave", () => { over = null; clearTimeout(wait); });
  box.addEventListener("click", e => { const a = of(e); if (a) { clearTimeout(wait); tell(a); if (e.detail) a.blur(); } });
  box.addEventListener("focusin", e => { const a = of(e); if (a?.matches(":focus-visible")) tell(a); });
}

/* Intakes: a row of cards over a ruler of months. The card in the middle grows, and the ruler shows its month.
   It moves by itself, by dragging, with the arrow keys or by pressing a month. The globe above flies to the country you choose */
if ($("#reel")) {
  const reel = $("#reel"), all = LANDS.flatMap(c => c.intake.map((m, k) => ({ c, m, main: !k }))).sort((a, b) => a.m - b.m || b.main - a.main);
  reel.innerHTML = all.map(({ c, m, main }, i) => `<a class="slot${i % 2 ? " g" : ""}" href="${landUrl(c)}" draggable="false"><span class="leaf"><span class="month">${MONTHS[m - 1].slice(0, 3)}</span>${flag(c.name)}</span><b>${c.name}</b><small>${main ? `Main intake${c.intake[1] ? `, also ${MONTHS[c.intake[1] - 1]}` : ""}` : `Second intake, main one in ${MONTHS[c.intake[0] - 1]}`}</small></a>`).join("");
  const slots = $$(".slot", reel), ticks = $("#ticks"), names = $("#months"), PER = 6;
  ticks.innerHTML = "<i></i>".repeat(12 * PER); const bars = [...ticks.children];
  names.innerHTML = MONTHS.map((m, i) => `<button ${all.some(x => x.m === i + 1) ? "" : "disabled"}><span>${m}</span><span aria-hidden="true">${m.slice(0, 3)}</span></button>`).join("");
  let at = all.findIndex(x => x.m === 9) - 3, goal = at, w = 0, raf = 0, drag = null, moved = false, rest = 0, seen = false;
  const gap = () => w * .1;
  const put = () => {
    raf = 0; at += (goal - at) * (drag ? .35 : .085); if (Math.abs(goal - at) < .002) at = goal;
    slots.forEach((x, i) => {
      const d = i - at, far = Math.abs(d), big = 1 + .5 * Math.max(0, 1 - far);
      x.style.visibility = far > 6 ? "hidden" : ""; if (far > 6) return;
      x.style.transform = `translate(${(d * (w + gap()) + Math.max(-1, Math.min(1, d)) * w * .25).toFixed(1)}px) scale(${big.toFixed(3)})`; x.classList.toggle("on", far < .5);
    });
    const lo = Math.max(0, Math.min(all.length - 1, Math.floor(at))), hi = Math.min(all.length - 1, lo + 1), m = all[lo].m + (all[hi].m - all[lo].m) * Math.max(0, Math.min(1, at - lo)), y = (m - .5) * PER - .5;
    bars.forEach((x, i) => { x.style.transform = `scaleY(${(1 + 2.6 * Math.exp(-((i - y) ** 2) / 5)).toFixed(3)})`; });
    [...names.children].forEach((x, i) => { const on = Math.round(m) === i + 1; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    if (at !== goal) go();
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(put); }, fly = () => dispatchEvent(new CustomEvent("fly", { detail: all[Math.max(0, Math.min(all.length - 1, Math.round(goal)))].c })), to = i => { goal = Math.max(0, Math.min(all.length - 1, i)); rest = -4000; go(); fly(); };
  [...names.children].forEach((x, i) => { x.onclick = () => { const k = all.findIndex(v => v.m === i + 1); rest = -9000; goal = k; go(); fly(); }; });
  slots.forEach((x, i) => { x.addEventListener("focus", () => { if (x.matches(":focus-visible")) to(i); }); x.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); } else if (Math.round(goal) !== i) { e.preventDefault(); e.stopPropagation(); to(i); } }); });
  reel.addEventListener("scroll", () => { reel.scrollLeft = 0; });
  reel.addEventListener("pointerdown", e => { if (e.button) return; drag = { x: e.clientX, from: goal, id: e.pointerId }; moved = false; });
  addEventListener("pointermove", e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) moved = true; if (moved) { goal = Math.max(-.4, Math.min(all.length - .6, drag.from - dx / (w + gap()))); go(); } });
  const drop = () => { if (!drag) return; drag = null; if (moved) to(Math.round(goal)); };
  addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
  new ResizeObserver(() => { w = slots[0].offsetWidth; put(); }).observe(reel);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }, { threshold: .3 }).observe(reel);
  if (!calm) setInterval(() => { if (!seen || drag || document.hidden || reel.matches(":hover, :has(:focus-visible)")) return; if ((rest += 250) >= 2500) { rest = 0; goal = goal >= all.length - 1 ? 0 : Math.round(goal) + 1; go(); } }, 250);
}

/* The services: the chosen one is shown large. Its icon draws itself, and a small plane moves on along a ring of 15 parts */
if ($("#services")) {
  const DRAW = [
    '<rect x="13" y="11" width="38" height="46" rx="5"/><path d="M24 11V8h16v3a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4z"/><circle cx="32" cy="28" r="5.500"/><path d="M22 43a10 10 0 0 1 20 0"/><path d="M23 50h18"/>',
    '<path d="M38 7H18a5 5 0 0 0-5 5v40a5 5 0 0 0 5 5h28a5 5 0 0 0 5-5V20z"/><path d="M38 7v13h13"/><path d="M32 49V30"/><path d="M24 37l8-8 8 8"/>',
    '<path d="M32 6l21 8v15c0 14-9 24-21 29C20 53 11 43 11 29V14z"/><path d="M22 31l7.500 7.500L43 24"/>',
    '<path d="M44 34v18a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5h22"/><path d="M18 22h14"/><path d="M18 32h9"/><path d="M18 47h16"/><path d="M52 9l6 6-22 22-8 2 2-8z"/><path d="M47 14l6 6"/>',
    '<path d="M8 24L32 9l24 15z"/><path d="M14 24v24"/><path d="M26 24v24"/><path d="M38 24v24"/><path d="M50 24v24"/><path d="M9 48h46"/><path d="M6 56h52"/>',
    '<path d="M4 25l28-13 28 13-28 13z"/><path d="M16 31v14c8 8 24 8 32 0V31"/><path d="M60 25v17"/><circle cx="60" cy="46" r="2.500"/>',
    '<rect x="9" y="9" width="46" height="36" rx="4"/><path d="M4 54h56"/><path d="M21 16h22a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H31l-7 6v-6h-3a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4z"/><path d="M24 22h16"/><path d="M24 27h10"/>',
    '<path d="M7 26v27a4 4 0 0 0 4 4h42a4 4 0 0 0 4-4V26"/><path d="M7 27l25 17 25-17"/><path d="M14 31V11a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v20"/><path d="M24 22l6 6 11-12"/>',
    '<rect x="6" y="10" width="44" height="26" rx="4"/><circle cx="28" cy="23" r="6"/><path d="M13 17v12"/><path d="M43 17v12"/><path d="M10 48c8-6 14-4 18 0h10c4 0 4 6 0 6H27"/><path d="M40 49l12-6c4-1 6 3 3 6L42 58H20l-10-3"/>',
    '<rect x="12" y="6" width="40" height="52" rx="5"/><circle cx="32" cy="27" r="11"/><path d="M21 27h22"/><path d="M32 16c-7 7-7 15 0 22"/><path d="M32 16c7 7 7 15 0 22"/><path d="M23 48h18"/>',
    '<path d="M54 26A23 23 0 0 0 12 21"/><path d="M12 9v12h12"/><path d="M10 38a23 23 0 0 0 42 5"/><path d="M52 55V43H40"/><path d="M39 25c-2-5-13-5-13 1 0 7 13 4 13 11 0 6-12 6-14 0"/><path d="M32 18v28"/>',
    '<path d="M8 44l5-13a5 5 0 0 1 5-3h28a5 5 0 0 1 5 3l5 13v10H8z"/><path d="M11 43h42"/><circle cx="18" cy="49" r="2"/><circle cx="46" cy="49" r="2"/><path d="M12 54v4h7v-4"/><path d="M45 54v4h7v-4"/><path d="M20 14l24-6-7 12-5-4-5 5-1-6z"/>',
    '<path d="M7 30L32 9l25 21"/><path d="M13 26v30h38V26"/><path d="M20 50V36"/><path d="M20 45h24v5"/><path d="M44 45v-2a5 5 0 0 0-5-5H27v7"/><path d="M28 24h8"/>',
    '<path d="M9 8h28a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H22l-9 8v-8H9a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5z"/><path d="M14 17h18"/><path d="M14 23h11"/><path d="M49 24h6a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5h-4v8l-9-8H30a5 5 0 0 1-5-5v-3"/><path d="M37 39h14"/>',
    '<path d="M32 58C20 45 13 36 13 26a19 19 0 0 1 38 0c0 10-7 19-19 32z"/><path d="M18 24l14-7 14 7-14 7z"/><path d="M25 28v7c4 4 10 4 14 0v-7"/>'
  ];
  const box = $("#services"), stage = $(".stage", box), list = $("ol", box), all = $$("li", list), n = all.length;
  all.forEach((x, i) => x.style.setProperty("--i", i));
  stage.innerHTML = `<div class="dial"><svg class="ring" viewBox="0 0 200 200">${all.map((_, i) => `<circle cx="100" cy="100" r="90" pathLength="360" stroke-dasharray="17 343" transform="rotate(${i * 24 - 90} 100 100)" style="--i:${i}"/>`).join("")}</svg><div class="jet"><svg viewBox="0 0 24 24"><path d="M22 12c0-1-1-1.700-2-1.700h-5L9.500 2H7.300l2.600 8.300H5.200L3.400 8H1.800l1 4-1 4h1.600l1.800-2.300h4.700L7.300 22h2.200l5.500-8.300h5c1 0 2-.7 2-1.700z"/></svg></div><div class="pic"></div></div><p><b></b><span></span></p>`;
  const parts = $$(".ring circle", stage), pic = $(".pic", stage), jet = $(".jet", stage), WAIT = 2600;
  let at = -1, turn = 0, seen = false, held = false, timer = 0;
  const show = i => {
    if (i === at) return;
    turn += at < 0 ? i : ((i - at) % n + n) % n > n / 2 ? ((i - at) % n + n) % n - n : ((i - at) % n + n) % n;
    at = i; stage.style.setProperty("--i", i); jet.style.rotate = `${turn * 24 + 8}deg`;
    all.forEach((x, k) => x.classList.toggle("on", k === i)); parts.forEach((x, k) => x.classList.toggle("on", k <= i));
    pic.innerHTML = `<svg viewBox="0 0 64 64">${DRAW[i].replace(/<(path|circle|rect) /g, '<$1 pathLength="1" ')}</svg>`;
    const words = $("p", stage); words.innerHTML = `<b>${i + 1}</b><span>${all[i].textContent}</span>`;
  };
  const next = () => { clearTimeout(timer); box.classList.toggle("runs", seen && !held && !calm); if (seen && !held && !calm) timer = setTimeout(() => { if (!document.hidden) show((at + 1) % n); next(); }, WAIT); };
  const hold = x => { held = x; next(); };
  all.forEach((x, i) => { x.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { show(i); hold(true); } }); x.addEventListener("click", () => { show(i); next(); }); });
  list.addEventListener("pointerleave", () => hold(false));
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) box.classList.add("in"); next(); }, { threshold: .15 }).observe($(".board", box));
  show(0);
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
  $$("button", asks).forEach((b, i) => { b.onclick = () => ask(i); });
  ask(0, true);
}

/* A brochure inside a book: two pages side by side on computers, one on phones. A leaf turns over like paper.
   Only the open pages and the next ones are loaded. "Read bigger" shows one page across the screen */
const brochure = (box, b) => {
  const [dir, n] = b.brochure, name = b.title || b.name, src = i => `assets/brochures/${dir}/${String(i).padStart(2, "0")}.webp`;
  const img = i => i > 0 && i <= n ? `<img src="${src(i)}" alt="${name}, brochure page ${i}" draggable="false">` : "";
  const two = b.wide ? { matches: false, addEventListener() {} } : matchMedia("(min-width: 901px)"), arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"}"/></svg>`;
  box.innerHTML = `<div class="leaves${b.wide ? " broad" : ""}" tabindex="0" role="group" aria-label="${name}: brochure"></div>
    <div class="bar"><button class="turn-to" data-d="-1" aria-label="Previous page">${arrow(-1)}</button><span role="status"></span><button class="turn-to" data-d="1" aria-label="Next page">${arrow(1)}</button>
      <button class="bigger">Read bigger</button><a class="ask-book" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about ${name}.`)}">Ask about this</a></div>`;
  const flip = $(".leaves", box), say = $(".bar span", box);
  let at = b.start || 1, busy = false;
  /* the pages lying open: [left, right], or [page] on a phone. The cover lies on the right by itself */
  const lie = i => two.matches ? (i <= 1 ? [0, 1] : [i - i % 2, i - i % 2 + 1]) : [i];
  const next = d => two.matches ? (at <= 1 ? (d > 0 ? 2 : 0) : at - at % 2 + 2 * d || 1) : at + d;
  const fits = i => i >= 1 && i <= n;
  const side = (i, cls) => `<div class="folio ${cls}${fits(i) ? "" : " blank"}">${img(i)}</div>`;
  const ahead = () => [1, -1].forEach(d => { const i = next(d); if (fits(i)) lie(i).filter(fits).forEach(x => { new Image().src = src(x); }); });
  const show = () => {
    const p = lie(at);
    flip.innerHTML = p.length > 1 ? side(p[0], "l") + side(p[1], "r") : side(p[0], "one");
    const seen = p.filter(fits);
    say.textContent = `${seen.join(" and ")} of ${n}`;
    $$(".turn-to", box).forEach(x => { x.disabled = !fits(next(+x.dataset.d)); });
    ahead();
  };
  const go = d => {
    const to = next(d);
    if (busy || !fits(to)) return;
    const old = lie(at), fresh = lie(to);
    at = to;
    if (calm || old.length < 2) { show(); if (!calm) $(".folio", flip).animate([{ transform: `perspective(70rem) rotateY(${d * 70}deg)`, opacity: .2 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,.8,.3,1)" }); return; }
    busy = true;
    /* underneath: the page that stays and the page that appears. On top: the leaf, with a page on each side */
    flip.innerHTML = side(d > 0 ? old[0] : fresh[0], "l") + side(d > 0 ? fresh[1] : old[1], "r")
      + `<div class="leafy ${d > 0 ? "r" : "l"}">${side(d > 0 ? old[1] : old[0], "front")}${side(d > 0 ? fresh[0] : fresh[1], "back")}</div>`;
    $(".leafy", flip).animate([{ transform: "rotateY(0)" }, { transform: `rotateY(${d * -180}deg)` }], { duration: 820, easing: "cubic-bezier(.45,.05,.3,1)", fill: "forwards" }).finished.then(() => { busy = false; show(); });
  };
  const read = i => {
    const d = document.createElement("dialog");
    d.className = b.wide ? "reading broad" : "reading"; d.setAttribute("aria-label", `${name}: brochure`);
    d.innerHTML = `<div class="desk" tabindex="0"></div><div class="bar"><button class="turn-to" data-d="-1" aria-label="Previous page">${arrow(-1)}</button><span role="status"></span><button class="turn-to" data-d="1" aria-label="Next page">${arrow(1)}</button><button class="bigger">Close</button></div>`;
    const paper = $(".desk", d), draw = k => { if (!fits(k)) return; i = k; paper.innerHTML = img(i); paper.scrollTop = 0; $("span", d).textContent = `${i} of ${n}`; $$(".turn-to", d).forEach(x => { x.disabled = !fits(i + +x.dataset.d); }); };
    $$(".turn-to", d).forEach(x => { x.onclick = () => draw(i + +x.dataset.d); });
    d.onkeydown = e => { if (e.key === "ArrowRight") draw(i + 1); if (e.key === "ArrowLeft") draw(i - 1); };
    d.onclick = e => { if (e.target === d || e.target === paper || e.target.closest(".bigger")) d.close(); };
    d.onclose = () => { d.remove(); at = i; show(); };
    document.body.append(d); draw(i); d.showModal(); paper.focus();
  };
  $$(".turn-to", box).forEach(x => { x.onclick = () => go(+x.dataset.d); });
  $(".bigger", box).onclick = () => read(lie(at).find(fits));
  flip.onkeydown = e => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } if (e.key === "Enter") read(lie(at).find(fits)); };
  let sx = 0, sy = 0;
  flip.onpointerdown = e => { sx = e.clientX; sy = e.clientY; };
  flip.onpointerup = e => { const dx = e.clientX - sx; if (Math.abs(e.clientY - sy) > 60) return; const r = flip.getBoundingClientRect(); if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); else if (e.pointerType !== "touch") go(e.clientX > r.left + r.width / 2 ? 1 : -1); };
  two.addEventListener("change", () => { if (!busy) show(); });
  show();
};

/* The bookshelf. Every line of BOOKS is a solid book. The open one unfolds into two pages */
$$(".shelf").forEach(box => {
  const place = box.dataset.place, books = BOOKS.filter(b => b.place === place);
  const inside = b => COURSES.filter(c => c.place === place && (place === "TPK" ? c.name.includes(b.name === "Early Childhood" ? "Early Childhood" : b.name === "Nursing" ? "Nurs" : b.name) && !(b.name === "Business" && c.name.includes("Childhood")) : c.university === b.name || c.level === b.name));
  const short = (c, b) => place === "USA" ? c.name.replace(/^(Professional Diploma|Mini Master's) in /, "") : place === "Dubai" ? c.name.replace("UK Diploma in ", "") : c.name;
  box.style.setProperty("--n", books.length);
  box.innerHTML = books.map((b, i) => {
    const list = inside(b), times = [...new Set(list.map(c => c.time).filter(Boolean))], same = place !== "India" && times.length === 1;
    return `<article class="book" style="--i:${i};--tall:${[100, 91, 96, 87, 94, 89, 98][i % 7]}%"><button class="spine" aria-expanded="false"><b>${b.short}</b><span>${b.count || list.length}</span></button>
      ${b.brochure ? '<div class="pages"><div class="reader"></div></div></article>' : `<div class="pages"><div class="page"><h3${/\w{13}/.test(b.name) ? ' class="long"' : ""}>${b.title || b.name}</h3><p class="at">${b.where}</p><p>${b.about}</p><a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about ${b.title || b.name}${place === "TPK" ? " courses at TPK Academy" : ""}.`)}">Ask about this</a></div>
      <ul class="page" tabindex="0" aria-label="${b.title || b.name}: courses">${list.map(c => `<li><a href="${applyUrl(c)}"><b>${short(c, b)}</b><small>${same ? "" : c.time || ""}</small></a></li>`).join("")}</ul></div></article>`}`;
  }).join("");
  const all = $$(".book", box), open = i => all.forEach((x, k) => { const on = k === i && !(x.classList.contains("on") && all.length > 1 && innerWidth <= 900); x.classList.toggle("on", on); $(".spine", x).setAttribute("aria-expanded", on); $(".pages", x).inert = !on; const paper = $(".reader:empty", x); if (on && paper) brochure(paper, books[k]); });
  all.forEach((x, i) => { $(".spine", x).onclick = () => { open(i); if (place !== "TPK" && x.classList.contains("on")) window.girl?.meet(books[i].name); if (innerWidth <= 900 && x.classList.contains("on")) { const y = x.getBoundingClientRect().top; if (y < 10 || y > innerHeight * .5) scrollBy({ top: y - 80, behavior: "smooth" }); } }; $(".pages", x).inert = true; });
  if (innerWidth <= 900) { if (books.length === 1) open(0); }
  else if (calm) open(0);
  else new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { me.disconnect(); if (!$(".book.on", box)) open(0); } }, { rootMargin: "0px 0px -35% 0px" }).observe(box);
});

/* ---------- Courses: one finder, one kind of card, one window for the details ---------- */
const LEVELS = ["Short course", "Certificate", "Diploma", "Bachelor's degree", "Master's degree", "Doctorate"];
const levelOf = c => {
  const n = c.name;
  if (/Mini|Short/.test(c.level || "")) return LEVELS[0];
  if (/Diploma|Midwifery|^D\. Pharm/.test(n)) return LEVELS[2];
  if (/Certificate/.test(n)) return LEVELS[1];
  if (/Ph\.D|Doctor|Pharm\.? ?D\b/.test(n)) return LEVELS[5];
  if (/\(Hons\)/.test(n)) return LEVELS[3];
  return /^(M\.|MSc|MBA|MCA|MSW|MD$|MS$|MA\b|Master|General MBA)/.test(n) ? LEVELS[4] : LEVELS[3];
};
const whereOf = c => c.place === "TPK" ? "TPK Academy" : c.place;
/* what is chosen in the finder: { subject: number in AREAS, country, uni }, each may be empty */
const fits = (c, f) => (f.subject === "" || AREAS[f.subject].match.test(c.name)) && (!f.country || c.place === f.country) && (!f.uni || c.university === f.uni);
const blank = () => ({ subject: "", country: "", uni: "" });
/* every university of the finder with its country: those with courses here, then the top universities of each country */
const SCHOOLS = [...new Map([...COURSES.filter(c => c.university).map(c => [c.university, c.place]), ...LANDS.flatMap(l => (TOP[l.name] || []).map(u => [u[0], spot(l)]))].reverse()).entries()].reverse();
/* the three questions of the finder. Choices without a course say so before they are picked */
const seeker = (box, f, changed) => {
  const opt = (v, t, now) => `<option value="${v}"${String(now) === String(v) ? " selected" : ""}>${t}</option>`;
  const draw = () => {
    const n = g => COURSES.filter(c => fits(c, { ...f, ...g })).length, tail = k => k ? ` (${k})` : " (ask us)";
    const lands = [["TPK", "TPK Academy"], ...LANDS.map(l => [spot(l), l.name])].map(([v, t]) => [v, t, n({ country: v, uni: "" })]);
    lands.sort((a, b) => !a[2] - !b[2]);
    /* only the universities of the chosen country, and for all countries a heading for each */
    const schools = SCHOOLS.filter(x => !f.country || x[1] === f.country).map(([v, p]) => [v, p, n({ country: p, uni: v })]).sort((a, b) => !a[2] - !b[2]), list = all => all.map(([v, , k]) => opt(v, v + tail(k), f.uni)).join("");
    const groups = f.country ? list(schools) : lands.map(([v, t]) => [t, schools.filter(x => x[1] === v)]).filter(x => x[1].length).map(([t, all]) => `<optgroup label="${t}">${list(all)}</optgroup>`).join("");
    box.innerHTML = `<label>Subject<select data-k="subject">${opt("", "Any subject", f.subject)}${AREAS.map((a, i) => opt(i, a.name + tail(n({ subject: i })), f.subject)).join("")}</select></label>
      <label>Where<select data-k="country">${opt("", "Any country", f.country)}${lands.map(([v, t, k]) => opt(v, t + tail(k), f.country)).join("")}</select></label>
      <label>University<select data-k="uni"${f.country && !schools.length ? " disabled" : ""}>${opt("", f.country === "TPK" ? "TPK Academy" : "Any university", f.uni)}${groups}</select></label>`;
    $$("select", box).forEach(s => { s.classList.toggle("set", s.value !== ""); s.onchange = () => { const k = s.dataset.k; f[k] = k === "subject" && s.value !== "" ? +s.value : s.value;
      /* a university brings its country along, and another country lets go of the university */
      if (k === "uni" && f.uni) { f.country = SCHOOLS.find(x => x[0] === f.uni)[1]; window.girl?.meet(f.uni); } else if (k === "country") f.uni = "";
      draw(); $(`[data-k=${k}]`, box).focus({ preventScroll: true }); changed(); }; });
  };
  draw();
  return draw;
};
const askUrl = c => waLink(`Hello, I would like to ask about ${c.name} (${[whereOf(c), c.university].filter(Boolean).join(", ")}).`);
/* Apply opens a form that knows the course already: the academy's own courses the application form (email), courses on the Study in India
   page the Study In India form (email), and all others the short Study Abroad form (WhatsApp). A function, because the bookshelf above needs it too */
function applyUrl(c) {
  return c.place === "TPK" ? `apply.html?course=${encodeURIComponent(c.name)}&where=TPK`
  : c.place === "India" && page === "study-in-india.html" ? `india-form.html?${new URLSearchParams({ course: c.name, university: c.university || "" })}`
  : `abroad-form.html?${new URLSearchParams({ course: c.name, university: c.university || "", country: c.place })}`;
}

/* the chosen courses wait in a bar at the bottom, to ask about all of them in one WhatsApp message */
const chosen = [];
const askAll = list => list.length === 1 ? askUrl(list[0]) : waLink("Hello, I would like to ask about these courses:\n" + list.map(c => `- ${c.name} (${[whereOf(c), c.university].filter(Boolean).join(", ")})`).join("\n"));
const picks = {
  bar: null, window: null,
  flip(c) {
    const i = chosen.indexOf(c);
    if (i >= 0) chosen.splice(i, 1); else chosen.push(c);
    this.show();
  },
  show() {
    if (!this.bar) { document.body.insertAdjacentHTML("beforeend", '<div class="tray" role="region" aria-label="Chosen courses" hidden></div>'); this.bar = $(".tray"); }
    this.bar.hidden = !chosen.length;
    this.bar.innerHTML = `<span role="status">${chosen.length} ${chosen.length === 1 ? "course" : "courses"} chosen</span>${chosen.length ? `<a class="btn go" target="_blank" rel="noopener" href="${askAll(chosen)}">Ask on WhatsApp</a>` : ""}<button class="btn line">Clear</button>`;
    $(".line", this.bar).onclick = () => { chosen.length = 0; this.show(); };
    document.documentElement.classList.toggle("choosing", !!chosen.length);
    $$(".course").forEach(x => { const on = chosen.includes(x.course), b = $(".vs-add", x); x.classList.toggle("chosen", on); if (b) { b.setAttribute("aria-pressed", on); b.textContent = on ? "Chosen" : "Choose"; } });
  },
  /* the details of one course */
  open(c) {
    let w = this.window;
    if (!w) { document.body.insertAdjacentHTML("beforeend", '<dialog class="window"><button class="shut" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div class="vs" style="--n:1"></div></dialog>'); w = this.window = $(".vs").closest(".window"); $(".shut", w).onclick = () => w.close(); w.onclick = e => { if (e.target === w) w.close(); }; }
    const say = v => v || "Ask a counsellor";
    w.setAttribute("aria-label", c.name);
    $(".vs", w).innerHTML = `<section style="--i:0"><h3>${c.name}</h3>
      <p><small>Level</small>${levelOf(c)}</p><p><small>Length</small>${say(c.time)}</p><p><small>Where</small>${whereOf(c)}</p><p><small>University or institute</small>${c.university || (c.place === "TPK" ? "TPK Academy" : say())}</p><p><small>About</small>${c.about || "A counsellor can tell you what is taught and how to get in."}</p>
      <div><a class="btn" href="${applyUrl(c)}">Apply</a><a class="btn line" target="_blank" rel="noopener" href="${askUrl(c)}">Ask on WhatsApp</a></div></section>`;
    w.showModal();
  }
};
const cards = new Map();
const cardOf = (c, onSave) => {
  let x = cards.get(c);
  if (x) return x;
  x = document.createElement("article");
  x.className = "course"; x.course = c; x.dataset.l = LEVELS.indexOf(levelOf(c));
  x.innerHTML = `<button class="name"><h3>${c.name}</h3></button><p class="by">${c.university ? `${c.university}, ${whereOf(c)}` : whereOf(c)}<br>${levelOf(c)}${c.time ? `, ${c.time}` : ""}</p>
    <dl><div><dt>Level</dt><dd>${levelOf(c)}</dd></div><div><dt>Length</dt><dd>${c.time || "Ask us"}</dd></div><div><dt>Where</dt><dd>${whereOf(c)}</dd></div></dl>
    <div class="do"><button class="vs-add" aria-pressed="false">Choose</button><button class="heart" aria-label="Save ${c.name}" aria-pressed="${saved.has(c)}">${HEART}</button></div>`;
  $(".name", x).onclick = () => picks.open(c);
  $(".vs-add", x).onclick = () => picks.flip(c);
  $(".heart", x).onclick = () => { saved.flip(c); $(".heart", x).setAttribute("aria-pressed", saved.has(c)); onSave?.(); };
  cards.set(c, x);
  return x;
};
/* put a list of cards in a box. Cards that stay slide to their new place, new ones rise into it */
const deal = (box, list, onSave) => {
  const was = new Map([...box.children].map(x => [x, x.getBoundingClientRect()])), first = !was.size;
  box.replaceChildren(...list.map(c => cardOf(c, onSave)));
  if (first || calm) return;
  let k = 0;
  for (const x of box.children) {
    const to = x.getBoundingClientRect(), from = was.get(x);
    if (to.top > innerHeight + 200) break;
    if (to.bottom < -200) continue;
    if (from) { const dx = from.left - to.left, dy = from.top - to.top; if (dx || dy) x.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.22,.8,.2,1)" }); }
    else x.animate([{ transform: "translateY(4rem) scale(.94)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 480, delay: Math.min(k++, 11) * 35, easing: "cubic-bezier(.22,.8,.2,1)", fill: "backwards" });
  }
};
/* when nothing matches: say why, and lead to someone who can help */
const nothing = (box, f, clear) => {
  const land = LANDS.find(l => spot(l) === f.country), none = land && !COURSES.some(c => c.place === f.country), top = land && f.uni && TOP[land.name]?.find(u => u[0] === f.uni);
  if (top) {
    box.innerHTML = `<h3>${top[0]}</h3><p>Some of its courses are in the list of top universities above. Ask us what is open to you.</p><div><a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello, I would like to ask about studying at ${top[0]}, ${land.name}.`)}">Ask on WhatsApp</a><button class="btn line see">See its courses</button><button class="btn line clear">Start again</button></div>`;
    $(".see", box).onclick = () => { $(`#top-lands [data-land="${land.name}"]`)?.click(); $("#universities").scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }); };
    $(".clear", box).onclick = clear;
    return;
  }
  box.innerHTML = `<h3>${none ? `No courses in ${land.name} are listed yet` : "No course on this site matches that"}</h3><p>${none ? "They will be listed here once the academy confirms them. Until then, ask us what is open to you." : "Try another subject or university, or ask us. A counsellor may know of one."}</p><div><button class="btn chat-now">Chat with Agent</button>${none ? `<a class="btn line" href="${landUrl(land)}">About ${land.name}</a>` : ""}<button class="btn line clear">Start again</button></div>`;
  $(".chat-now", box).onclick = () => $(".wa").click();
  $(".clear", box).onclick = clear;
};

/* The boarding pass on the home page: from Sri Lanka to one country after another, with a subject. Both flip over like the
   board at an airport. Pressing the pass opens the finder with that choice */
if ($("#pass")) {
  const box = $("#pass"), flaps = $$(".flap", box), hold = $(".hold", box), link = $(".whole", box), plane = $(".plane", box);
  const TINT = ["#cfddff", "#bdeeda", "#dbe6f7", "#c9efe6"], order = [3, 0, 5, 1, 2, 8, 4, 6, 7, 9];
  /* the order of the countries takes turns between those with courses here and the others */
  const ready = LANDS.filter(l => COURSES.some(c => c.place === spot(l))), rest = LANDS.filter(l => !ready.includes(l)), lands = rest.flatMap((l, i) => i % 3 ? [l] : [ready[i / 3 % ready.length], l]);
  let now = -1, play = !calm, spent = 0;
  const flip = (el, html) => {
    const old = el.dataset.now || ""; el.dataset.now = html;
    if (calm || !old || old === html) { el.innerHTML = `<span>${html}</span>`; return; }
    el.innerHTML = `<span>${html}</span><span class="low" aria-hidden="true">${old}</span><span class="top" aria-hidden="true">${old}</span><span class="new" aria-hidden="true">${html}</span>`;
    const o = { duration: 300, easing: "cubic-bezier(.5,0,.8,.6)", fill: "both" };
    $(".top", el).animate([{ transform: "rotateX(0deg)" }, { transform: "rotateX(-90deg)" }], o);
    $(".new", el).animate([{ transform: "rotateX(90deg)" }, { transform: "rotateX(0deg)" }], { duration: 420, delay: 300, easing: "cubic-bezier(.2,1.3,.4,1)", fill: "both" }).finished.then(() => { if (el.dataset.now === html) el.innerHTML = `<span>${html}</span>`; }, () => {});
  };
  const show = i => {
    now = i; spent = 0;
    const k = order[i % order.length], a = AREAS[k], l = lands[i % lands.length], n = COURSES.filter(c => fits(c, { subject: k, country: spot(l), uni: "" })).length;
    
    flip(flaps[0], `${flag(l.name)}${spot(l)}`); setTimeout(() => flip(flaps[1], a.name), calm ? 0 : 140); setTimeout(() => flip(flaps[2], n ? `${n} ${n === 1 ? "course" : "courses"}` : "Ask us"), calm ? 0 : 280);
    link.href = `study-abroad.html?subject=${k}&country=${encodeURIComponent(spot(l))}#find`; link.pick = { subject: k, country: spot(l) };
    link.setAttribute("aria-label", `${a.name} in ${l.name}: open the course finder`);
    document.documentElement.style.setProperty("--tint", TINT[i % 4]);
    if (!calm) plane.animate([{ transform: "translateX(-40%)", opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .88 }, { transform: "translateX(40%)", opacity: 0 }], { duration: 3600, easing: "cubic-bezier(.45,0,.4,1)" });
  };
  const label = () => { hold.classList.toggle("off", !play); hold.setAttribute("aria-label", play ? "Pause the boarding pass" : "Play the boarding pass"); };
  hold.onclick = () => { play = !play; label(); };
  link.onclick = e => { e.preventDefault(); e.stopPropagation(); dispatchEvent(new CustomEvent("tpk-find", { detail: link.pick })); };
  show(0); label();
  /* it waits while the pointer rests on it, so that what is read is what opens */
  setInterval(() => { const r = box.getBoundingClientRect(); if (play && !document.hidden && (r.bottom > 80 && r.top < innerHeight) && !box.matches(":hover, :has(:focus-visible)") && (spent += 250) >= 4200) show(now + 1); }, 250);
}

/* The course list. <div class="course-list" data-place="India"> shows one country, without data-place it is the finder on the Study Abroad page, with every course. Its cards come out when something is chosen */
$$(".course-list").forEach(box => {
  const place = box.dataset.place, all = COURSES.filter(c => !place || c.place === place), STEP = 12;
  const wrap = box.closest(".has-courses");
  if (wrap) wrap.hidden = !all.length;
  if (!all.length) return;
  $$(".no-courses").forEach(x => { x.hidden = true; });
  const unis = [...new Set(all.map(c => c.university).filter(Boolean))];
  box.innerHTML = `${place ? "" : '<div class="seeker"></div>'}
    <div class="tools"><label class="sr" for="q">Search by name</label><input class="search" id="q" type="search" placeholder="Or search by name" autocomplete="off">
    ${place ? "" : `<button class="only" aria-pressed="false">${HEART}Saved</button>`}</div>
    ${place && unis.length > 1 ? `<label class="uni">University <select><option value="">All universities</option>${unis.map(x => `<option value="${x}">${BOOKS.find(b => b.name === x)?.full || x}</option>`).join("")}</select></label>` : ""}
    <p id="count" role="status"></p><div class="hits"></div><div class="none" hidden></div><button class="btn line all">Show all</button><a class="btn send" target="_blank" rel="noopener" hidden>Ask about these on WhatsApp</a>`;
  const q = $(".search", box), hitsBox = $(".hits", box), none = $(".none", box), only = $(".only", box), every = $(".all", box), send = $(".send", box), uni = $(".uni select", box);
  const f = blank();
  let full = false, mine = !place && query.has("saved"), redo = () => {};
  const clear = () => { Object.assign(f, blank()); q.value = ""; mine = false; redo(); draw(); };
  const draw = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), exact = q.value.trim().toLowerCase();
    const hits = all.filter(c => (!mine || saved.has(c)) && fits(c, f) && (!uni || !uni.value || c.university === uni.value)
      && words.every(w => `${c.name} ${/\bIT\b|Comput|CSE|Information/.test(c.name) ? "IT computing information technology" : ""} ${c.place} ${c.university || ""} ${c.level || ""} ${c.about || ""}`.toLowerCase().includes(w)));
    /* names that match come before courses that only mention the word */
    if (words.length) { const rank = c => { const n = c.name.toLowerCase(); return n === exact ? 0 : words.every(w => n.includes(w)) ? 1 : 2; }; hits.sort((a, b) => rank(a) - rank(b)); }
    const idle = !place && !full && !mine && !words.length && f.subject === "" && !f.country && !f.uni, list = idle ? [] : full || mine ? hits : hits.slice(0, STEP);
    if (only) only.setAttribute("aria-pressed", mine);
    $("#count").textContent = hits.length ? `${hits.length} ${hits.length === 1 ? "course" : "courses"}` : mine ? "Nothing saved yet. Tap the heart on a course to keep it here." : "";
    deal(hitsBox, list, () => { if (mine) draw(); });
    none.hidden = !!hits.length || mine;
    if (!none.hidden) nothing(none, f, clear);
    every.hidden = list.length === hits.length;
    every.textContent = `Show all ${hits.length} courses`;
    send.hidden = !mine || !hits.length;
    if (!send.hidden) send.href = askAll(hits);
  };
  if (!place) {
    const s = query.get("subject");
    if (s && AREAS[s]) f.subject = +s;
    f.country = query.get("country") || ""; const u = SCHOOLS.find(x => x[0] === query.get("university")); if (u) [f.uni, f.country] = u;
    redo = seeker($(".seeker", box), f, () => { full = mine = false; draw(); });
addEventListener("tpk-find", e => { Object.assign(f, blank(), e.detail); q.value = ""; full = mine = false; redo(); draw(); box.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }); });
  }
  q.oninput = () => { mine = false; draw(); };
  if (only) only.onclick = () => { mine = !mine; q.value = ""; Object.assign(f, blank()); redo(); draw(); };
  every.onclick = () => { const had = hitsBox.children.length; full = true; draw(); $$(".name", hitsBox)[had].focus({ preventScroll: true }); };
  if (uni) uni.onchange = () => { full = false; draw(); if (uni.value) window.girl?.meet(uni.value); };
  const wanted = !place && query.get("find");
  if (wanted) q.value = wanted;
  draw();
  if (wanted || mine || !place && ["subject", "country", "university"].some(k => query.get(k))) box.scrollIntoView({ block: "start", behavior: "instant" });
  const exact = wanted && all.find(c => c.name === wanted);
  if (exact && !document.documentElement.classList.contains("look")) setTimeout(() => picks.open(exact), 700);
});

/* About us: the drawing beside the five points is the one of the point in the middle of the screen, or under the mouse */
if ($(".why")) {
  const points = $$(".why li"), signs = $$(".why-sign svg"), show = i => { points.forEach((x, k) => x.classList.toggle("on", k === i)); signs.forEach((x, k) => x.classList.toggle("on", k === i)); };
  points.forEach((x, i) => { x.prepend(signs[i].cloneNode(true)); x.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") show(i); }); });
  const near = () => { const mid = innerHeight * .5, far = points.map(x => { const r = x.getBoundingClientRect(); return Math.abs((r.top + r.bottom) / 2 - mid); }); show(far.indexOf(Math.min(...far))); };
  addEventListener("scroll", near, { passive: true }); near();
}

$$("#main .chat-now, .go-chat").forEach(b => { b.onclick = () => $(".wa").click(); });
/* names offered while typing in the forms */
$$("#course-names").forEach(x => { x.innerHTML = [...new Set([...PROGRAMS.groups.flatMap(g => g.list.map(c => g.pre + c.name)), ...COURSES.map(c => c.name)])].map(n => `<option value="${n}">`).join(""); });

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

/* Boxes for documents. `files` holds what was added, `most` is the limit for all files together in MB, `each` the number of files in a box */
const text = (tag, value, cls) => { const e = document.createElement(tag); e.textContent = value; if (cls) e.className = cls; return e; };
const dropBoxes = (f, files, most, each = 3) => {
  const MAX = 10, TYPES = ["pdf", "jpg", "jpeg", "png"], size = n => n < 1048576 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1048576).toFixed(1)} MB`;
  /* documents stay in the browser until the student sends them */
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
        else if (files[key].length === each) bad.push(`You can add up to ${each} files here, so ${x.name} was left out.`);
        else if (Object.values(files).flat().reduce((n, y) => n + y.size, x.size) > most * 1048576) bad.push(`All files together can be up to ${most} MB, so ${x.name} was left out.`);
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
};

/* a file as text, the only form in which the academy's Google script can take it */
const asText = x => new Promise((ok, no) => {
  const r = new FileReader();
  r.onload = () => ok(r.result.split(",")[1] || "");
  r.onerror = no;
  r.readAsDataURL(x);
});
/* sent as plain text, because the Google script accepts no other kind from a website */
const toAcademy = async what => {
  const r = await fetch(SITE.applyUrl, { method: "POST", body: JSON.stringify(what) }), a = r.ok && await r.json();
  if (!a || !a.ok) throw new Error("not sent");
  return a;
};

/* A form as one email to the academy: the details, a PDF of the details and photos (js/student-pdf.js), and the files as they are.
   `all` is [{ box, file }]. Gives back the PDF. Without the Google address in js/data.js nothing is sent */
const TOO_LARGE = "Your files are too large for one email. Remove the largest one, or add a smaller copy of it.";
const sendForm = async ({ title, name, email, course, rows, all }) => {
  const MB = 1048576, isPhoto = x => !/\.pdf$/i.test(x.name);
  const pdf = await studentPdf({ title, name, rows: [...rows, ["Date", new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Colombo" })]], photos: all.filter(x => isPhoto(x.file)) });
  if (!SITE.applyUrl) return pdf;
  /* one email holds 17 MB. Large photos are made smaller only when they would not fit */
  const total = list => list.reduce((n, x) => n + x.file.size, pdf.size);
  let list = all;
  for (const side of [2800, 1900]) if (total(list) > 16.5 * MB) list = await Promise.all(all.map(async x => isPhoto(x.file) ? { ...x, file: await lighterPhoto(x.file, side).catch(() => x.file) } : x));
  if (total(list) > 16.5 * MB) throw new Error(TOO_LARGE);
  await toAcademy({ title, name, email, course, rows, files: [{ name: pdf.name, data: await asText(pdf) }, ...await Promise.all(list.map(async x => ({ box: x.box, name: x.file.name, data: await asText(x.file) })))] });
  return pdf;
};

/* The Study In India form: the details and the files go to the academy in one email, with a PDF of everything (js/student-pdf.js) */
if ($("#student")) {
  const f = $("#student"), done = $("#student-next"), files = { identity: [], al: [], ol: [] };
  const BOXES = [["identity", "NIC or passport"], ["al", "A/L certificate"], ["ol", "O/L certificate"]];
  const problem = $("#student-problem"), button = $("#student-send");
  const title = f.dataset.title, asked = key => (query.get(key) || "").trim().slice(0, 150);
  BOOKS.filter(b => b.place === "India").forEach(b => f.university.add(new Option(b.name, b.name)));
  /* only the courses of the chosen university, in groups from Diploma to Doctorate */
  const fillCourses = () => {
    const uni = f.university.value, all = COURSES.filter(c => c.place === "India" && c.university === uni);
    f.course.replaceChildren(new Option(uni ? "Select a course" : "Select a university first", ""));
    LEVELS.forEach(level => {
      const group = Object.assign(document.createElement("optgroup"), { label: level });
      all.filter(c => levelOf(c) === level).forEach(c => group.append(new Option(c.name, c.name)));
      if (group.children.length) f.course.append(group);
    });
    if (uni) f.course.add(new Option("Not decided yet", "Not decided yet"));
    f.course.disabled = !uni;
  };
  /* a university and a course that were chosen on another page are filled in already, and can be changed */
  if ([...f.university.options].some(o => o.value === asked("university"))) f.university.value = asked("university");
  fillCourses();
  if ([...f.course.options].some(o => o.value === asked("course"))) f.course.value = asked("course");
  f.university.onchange = fillCourses;
  /* the Google script takes 8 files: the PDF and 2 from each box */
  dropBoxes(f, files, 60, 2);
  $("#student-preview").hidden = !!SITE.applyUrl; $(".hint", f).hidden = !SITE.applyUrl;
  f.onsubmit = async e => {
    e.preventDefault();
    if (button.disabled) return;
    const name = f.fullname.value.trim(), all = BOXES.flatMap(([key, box]) => files[key].map(file => ({ box, file })));
    const rows = [...$$(".field:not([hidden])", f).map(x => [$("label", x).firstChild.data.trim(), $("input, select", x).value.trim()]).filter(x => x[1]), ...BOXES.filter(([key]) => !files[key].length).map(([, box]) => [box, "Not added"])];
    const say = text => { problem.textContent = text; };
    say("");
    /* nothing may change while the form is on its way */
    f.inert = true; button.disabled = true; button.textContent = SITE.applyUrl ? "Sending" : "Making the PDF";
    try {
      const pdf = await sendForm({ title, name, email: f.email.value.trim(), course: f.course.selectedOptions[0].parentElement === f.course ? f.university.value : f.course.value, rows, all });
      if (!SITE.applyUrl) {
        const see = $("#student-pdf");
        if (see.href) URL.revokeObjectURL(see.href);
        see.href = URL.createObjectURL(pdf); see.download = pdf.name;
      }
      const sent = !!SITE.applyUrl;
      $("h2", done).textContent = sent ? "Your form was sent" : "This is a preview";
      $("#student-say").textContent = sent ? "A student counsellor will contact you during office hours, Monday to Friday, 9:00 am to 5:00 pm."
        : "Nothing was sent, and your files did not leave this device. When the form is ready, the academy will receive this PDF by email.";
      $("#student-moves").hidden = sent;
      f.hidden = true; $("#student-preview").hidden = true; done.hidden = false;
      $("h2", done).focus({ preventScroll: true }); done.scrollIntoView({ block: "center" });
    } catch (wrong) {
      say(wrong.message === TOO_LARGE ? TOO_LARGE : `Your form was not sent. Check your internet connection and try again, or call ${SITE.phone}.`);
    } finally {
      f.inert = false; button.disabled = false; button.textContent = "Send";
    }
  };
  $("#student-back").onclick = () => { done.hidden = true; f.hidden = false; $("#student-preview").hidden = false; f.scrollIntoView({ block: "start" }); };
}

/* The Study Abroad form: the chosen course on top, then name, email and phone number, no documents.
   It opens WhatsApp with everything written in. SITE.abroadBy = "email" in js/data.js sends it to the academy by email instead */
if ($("#abroad")) {
  const f = $("#abroad"), button = $("#abroad-send"), problem = $("#abroad-problem"), done = $("#abroad-next"), byEmail = SITE.abroadBy === "email" && !!SITE.applyUrl;
  const [course, university, country] = ["course", "university", "country"].map(key => (query.get(key) || "").trim().slice(0, 150)), where = [university, country].filter(Boolean).join(", ");
  if (course) { $("#abroad-course b").textContent = course; $("#abroad-course span").textContent = where; $("#abroad-course").hidden = false; }
  if (byEmail) button.textContent = "Send";
  f.onsubmit = async e => {
    e.preventDefault();
    if (button.disabled) return;
    const rows = [["Course", course], ["University", university], ["Country", country], ["Name", f.fullname.value.trim()], ["Email", f.email.value.trim()], ["Phone number", f.phone.value.trim()]].filter(x => x[1]);
    problem.textContent = "";
    if (!byEmail) return void window.open(waLink(`Study Abroad\n\nHello, I would like to apply${course ? "" : " to study abroad"}.\n${rows.map(x => x.join(": ")).join("\n")}`), "_blank", "noopener");
    f.inert = true; button.disabled = true; button.textContent = "Sending";
    try {
      await toAcademy({ title: "Study Abroad", name: f.fullname.value.trim(), email: f.email.value.trim(), course, rows, files: [] });
      f.hidden = true; done.hidden = false; $("h2", done).focus({ preventScroll: true }); done.scrollIntoView({ block: "center" });
    } catch {
      problem.textContent = `Your form was not sent. Check your internet connection and try again, or call ${SITE.phone}.`;
    }
    f.inert = false; button.disabled = false; button.textContent = "Send";
  };
}

/* The application: three steps, then a check before sending */
if ($("#application")) {
  const f = $("#application"), parts = $$("fieldset", f), marks = $$("#steps li"), done = $("#app-done");
  const files = { identity: [], results: [] };
  let step = 0;

  /* links can fill in the course and the place */
  COUNTRIES.forEach(c => f.place.add(new Option(c.name, c.name)));
  LANDS.filter(c => !c.page).forEach(c => f.place.add(new Option(c.name, c.name)));
  f.course.value = query.get("course") || "";
  if ([...f.place.options].some(o => o.value === query.get("where"))) f.place.value = query.get("where");
  if (!SITE.applyUrl) $("#app-preview").hidden = false;

  dropBoxes(f, files, 15);

  /* the email is titled TPK Academy, unless another country was chosen */
  const titleOf = () => f.place.value.startsWith("TPK") ? "TPK Academy" : "New application";
  const names = key => files[key].length ? files[key].map(x => x.name).join(", ") : "Not added, to be sent later";
  const rows = () => [
    [0, "Course", f.course.value.trim() || "Not sure, please advise me"], [0, "Where", f.place.value],
    [0, "Finished so far", f.finished.value], [0, "Scholarship check", f.scholarship.checked ? "Yes" : "No"],
    ...(f.note.value.trim() ? [[0, "Message", f.note.value.trim()]] : []),
    [1, "Name", f.fullname.value.trim()], [1, "Phone or WhatsApp", f.phone.value.trim()], [1, "Email", f.email.value.trim() || "Not given"],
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
      $(".mail-top", done).textContent = `${titleOf()}: ${f.fullname.value.trim()}${f.course.value.trim() ? `, ${f.course.value.trim()}` : ""}`;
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
    const send = $("#send"), problem = $("#app-problem");
    if (send.disabled) return;
    send.disabled = true; send.textContent = "Sending"; problem.textContent = "";
    try {
      const all = [["identity", "Passport or NIC"], ["results", "Results sheet"]].flatMap(([key, box]) => files[key].map(file => ({ box, file })));
      await sendForm({ title: titleOf(), name: f.fullname.value.trim(), course: f.course.value.trim(), email: f.email.value.trim(), all, rows: rows().filter(x => x[0] < 2 || !files[x[1] === "Results sheet" ? "results" : "identity"].length).map(x => [x[1], x[2]]) });
      finish(true);
    } catch (wrong) {
      problem.textContent = wrong.message === TOO_LARGE ? TOO_LARGE : `Your application was not sent. Check your internet connection and try again, or call ${SITE.phone}.`;
    }
    send.disabled = false; send.textContent = "Send application";
  };
  go(0, false);
  /* someone who comes from a course sees it filled in at once */
  if (f.course.value && !document.documentElement.classList.contains("look")) setTimeout(() => (innerWidth <= 900 ? $("#steps") : f).scrollIntoView({ block: "start" }), 300);
}

/* Country pages: a question that opens in WhatsApp, already written */
if ($("#ask")) $("#ask").onsubmit = e => {
  e.preventDefault();
  window.open(waLink(`Hello, I would like to study ${e.target.subject.value.trim()} in ${e.target.dataset.country}. What are my options?`), "_blank", "noopener");
};
if ($("#questions")) $("#questions").innerHTML = QUESTIONS.map(x => `<details><summary>${x.q}</summary><p>${x.a}</p></details>`).join("");

/* Motion. The site behaves like a pop-up book: sections lie flat on the page and stand up as they are scrolled into view,
   and cards flip up. Without this part everything is simply visible. */
else {
  const root = document.documentElement, hover = matchMedia("(hover:hover)").matches;
  /* headlines come in by the word */
  const heads = $$("#main h1:not(.first), #main h2:not(.sr):not([tabindex])").filter(h => h.textContent.trim());
  heads.forEach(h => { const t = h.textContent.trim(); h.setAttribute("aria-label", t); h.innerHTML = t.split(/\s+/).map((w, i) => `<span class="wd" aria-hidden="true"><span style="--n:${i}">${w}</span></span>`).join(" "); h.classList.add("wait"); });
  $$(".course").slice(0, 9).forEach(x => x.classList.add("flip"));
  const flips = $$(".flip, .faces img, .faq details, #steps li");
  flips.forEach(x => x.classList.add("down"));
  if ($("#stairs")) $("#stairs").classList.add("down");
  let queue = 0, last = 0;
  const show = new IntersectionObserver(all => {
    const t = performance.now();
    if (t - last > 200) queue = 0;
    last = t;
    all.filter(e => e.isIntersecting).forEach(e => {
      const x = e.target;
      show.unobserve(x);
      if (x.matches(".wait")) { x.classList.remove("wait"); x.classList.add("say-it"); return; }
      x.style.setProperty("--k", Math.min(queue++, 8));
      x.classList.add("up"); x.classList.remove("down");
      if (x.id !== "stairs") x.addEventListener("animationend", e => { if (e.target === x) { x.classList.remove("up"); x.style.removeProperty("--k"); } });
    });
  }, { rootMargin: "0px 0px -9% 0px" });
  [...heads, ...flips, ...$$("#stairs")].forEach(x => show.observe(x));

  /* keyboard users reach things before they scroll to them, and paper needs everything open */
  const openAll = within => $$(".down, .wait").filter(x => !within || x.contains(within)).forEach(x => x.classList.remove("down", "wait"));
  addEventListener("focusin", e => openAll(e.target));
  addEventListener("beforeprint", () => openAll());

  const flight = $("#stairs");
  if (hover) {
    const pull = (el, f) => {
      let box, wait = 0;
      el.addEventListener("pointerenter", () => { box = el.getBoundingClientRect(); });
      el.addEventListener("pointermove", e => { if (wait || !box) return; wait = requestAnimationFrame(() => { wait = 0; if (box) f((e.clientX - box.left) / box.width - .5, (e.clientY - box.top) / box.height - .5); }); });
      el.addEventListener("pointerleave", () => { box = null; f(0, 0); });
    };
    $$(".mark, .tile:not(.chat), .person img, .faces img").forEach(el => { el.classList.add("tilt"); pull(el, (x, y) => { el.style.transform = x || y ? `perspective(50rem) rotateY(${(x * 16).toFixed(1)}deg) rotateX(${(-y * 14).toFixed(1)}deg) translateZ(1.4rem)` : ""; }); });
    if (flight) pull(flight, (x, y) => { flight.style.setProperty("--ry", `${(x * 9).toFixed(1)}deg`); flight.style.setProperty("--rx", `${(y * -7).toFixed(1)}deg`); });
    $$("#main .btn").forEach(el => pull(el, (x, y) => { el.style.translate = x || y ? `${(x * 14).toFixed(1)}px ${(y * 10).toFixed(1)}px` : ""; }));
  }
  /* 100% counts up when it is first seen */
  $$("[data-count]").forEach(t => new IntersectionObserver((all, io) => {
    if (!all.some(x => x.isIntersecting)) return;
    io.disconnect();
    const from = performance.now(), end = +t.dataset.count, go = now => { const k = Math.max(0, Math.min(1, (now - from) / 1500)); t.textContent = `${Math.round(end * (1 - (1 - k) ** 3))}%`; if (k < 1) requestAnimationFrame(go); };
    requestAnimationFrame(go);
  }).observe(t));
}

/* This page is being shown inside a bubble of another page (`look` is set in the head). It only scrolls: a press opens it */
if (document.documentElement.classList.contains("look")) {
  const say = m => parent.postMessage(m, "*"), el = document.scrollingElement;
  addEventListener("click", e => {
    e.preventDefault(); e.stopImmediatePropagation();
    say({ tpk: "press", y: scrollY, href: e.target.closest?.("a[href]")?.getAttribute("href") || "", x: e.clientX / innerWidth, up: e.clientY / innerHeight });
  }, true);
  /* at the top and the bottom the wheel must not go on to the page behind */
  addEventListener("wheel", e => { if (e.deltaY < 0 ? scrollY <= 0 : scrollY + innerHeight >= el.scrollHeight - 1) e.preventDefault(); }, { passive: false });
  /* down slowly, a rest at the end, quickly back, and again */
  let ride = 0;
  const roam = () => {
    let y = 0, was = performance.now(), wait = 0, up = false; cancelAnimationFrame(ride);
    const step = now => {
      const dt = Math.min(60, now - was), end = document.documentElement.scrollHeight - innerHeight; was = now;
      if (wait > 0) wait -= dt;
      else if (up) { y = Math.max(0, y - Math.max(40, y * 3.4) * dt / 1000); if (y <= 0) { up = false; wait = 1200; } }
      else { y = Math.min(end, y + 340 * dt / 1000); if (y >= end) { up = true; wait = 1100; } }
      scrollTo({ top: y, behavior: "instant" }); ride = requestAnimationFrame(step);
    };
    if (!calm) ride = requestAnimationFrame(step);
  };
  addEventListener("message", e => {
    if (e.source !== parent || !e.data) return;
    if (e.data.tpk === "top") { cancelAnimationFrame(ride); scrollTo({ top: 0, behavior: "instant" }); }
    if (e.data.tpk === "roam") roam();
    if (e.data.tpk === "dark") document.documentElement.classList.toggle("dark", !!e.data.on);
  });
  addEventListener("load", () => Promise.race([document.fonts.ready, new Promise(ok => setTimeout(ok, 600))]).then(() => say({ tpk: "ready" })));
}

/* Moving things rest while their part of the page is out of sight, so that the computer has its hands free for what is on the screen */
{
  const doze = new IntersectionObserver(all => all.forEach(e => e.target.classList.toggle("asleep", !e.isIntersecting)), { rootMargin: "12% 0px" });
  $$("#main > *:not(.pile), .pile > *, .panel, #footer").forEach(x => doze.observe(x));
  /* the big cards slide over each other: a card with the next one on top of it rests too */
  const deck = $(".deck"), cards = deck ? $$(":scope > .panel", deck) : []; let due = 0;
  const look = () => { due = 0; const tops = cards.map(x => x.getBoundingClientRect()); cards.forEach((x, i) => x.classList.toggle("under", !!tops[i + 1] && tops[i + 1].top - tops[i].top < tops[i].height * .3)); };
  if (cards.length > 1) addEventListener("scroll", () => { if (!due && !deck.closest(".asleep")) due = requestAnimationFrame(look); }, { passive: true });
}

/* The mouse. The black cap with its swinging tassel is drawn here and the browser's own pointer is hidden while it shows. A round light
   follows, which grows over buttons and says "View" over cards */
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !document.documentElement.classList.contains("look")) {
  document.body.insertAdjacentHTML("beforeend", `<div class="halo" aria-hidden="true"><i></i><b></b></div><div class="cap" aria-hidden="true"><img src="assets/img/cap.svg" alt="" width="40" height="40"><img src="assets/img/cap-link.svg" alt="" width="46" height="46"></div><svg class="tassel" viewBox="-6 -2 12 22" aria-hidden="true"><g fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M0 0v3.500"/><path d="M-1 3.200h2l1 6q-2 .8-4 0Z"/></g><path d="M0 0v3.500" stroke="#000" stroke-width="1.200" stroke-linecap="round"/><path d="M-1 3.200h2l1 6q-2 .8-4 0Z" fill="#000"/><path d="M-1.150 4.700h2.300" stroke="#fff" stroke-width=".6"/></svg>`);
  const halo = $(".halo"), glow = $("i", halo), word = $("b", halo), tas = $(".tassel"), cap = $(".cap");
  let x = -200, y = -200, hx = x, hy = y, size = 30, goal = 30, off = 0, offTo = 0, a = 0, v = 0, pace = 0, last = 0, run = 0, mode = "", down = false, over = null, stale = false, seen = false;
  const HANG = { rest: [25.14, 17.01, 1], press: [29.62, 20.06, 1.12] };
  const read = el => {
    over = el; let m = "", text = "";
    if (!el || !el.closest) m = "none";
    else if (el.closest("input:not([type=checkbox], [type=file]), textarea, iframe")) m = "type";
    else {
      const hit = el.closest("a, button, summary, select, label, [role=button], .frame"), slide = el.closest(".globe canvas, .reel, .world"), book = el.closest(".leaves"), card = el.closest(".panel:not(.aid)");
      if (hit) { const r = hit.getBoundingClientRect(); m = "press"; if (!hit.matches("button, summary, label, select, .rows a") && r.height > 90 && r.width > 200 || hit.matches(".frame")) { m = "card"; text = hit.matches(".frame") ? "Open" : "View"; } }
      else if (book) { m = "card"; text = "Turn"; }
      else if (slide) { m = "card"; text = "Drag"; }
      else if (card) { m = "card"; text = "View"; }
    }
    if (m === mode && (!text || text === word.textContent)) return;
    if (m === "press" || m === "card") v += (mode === "press" || mode === "card") ? 0 : 5;
    mode = m; if (text) word.textContent = text;
    halo.dataset.mode = m; tas.classList.toggle("off", m === "type" || m === "none"); cap.dataset.mode = m;
    goal = m === "card" ? 104 : m === "press" ? 64 : 30; offTo = m === "card" ? 1 : 0;
  };
  const hang = () => { cap.style.transform = `translate(${x - 2}px, ${y - 2}px)`; const [tx, ty, k] = mode === "press" || mode === "card" ? HANG.press : HANG.rest; tas.style.transform = `translate(${x + tx}px, ${y + ty}px) scale(${k}) rotate(${a.toFixed(2)}deg)`; };
  const frame = now => {
    const dt = Math.min(2.2, (now - last) / 16.7 || 1); last = now;
    if (stale) { stale = false; read(document.elementFromPoint(x, y)); }
    const f = 1 - Math.pow(calm ? 0 : .8, dt);
    hx += (x - hx) * f; hy += (y - hy) * f; size += (goal * (down ? .8 : 1) - size) * f; off += (offTo - off) * f;
    halo.style.transform = `translate(${(hx + off * 20).toFixed(1)}px, ${(hy + off * 24).toFixed(1)}px)`; glow.style.transform = `scale(${(size / 104).toFixed(4)})`;
    /* the tassel is a small pendulum that the hand pushes */
    if (!calm) { v += (-a * .055 + Math.max(-9, Math.min(9, pace * .5))) * dt; v *= Math.pow(.9, dt); a = Math.max(-78, Math.min(78, a + v * dt)); pace *= .55; }
    hang();
    run = Math.abs(x - hx) + Math.abs(y - hy) > .1 || Math.abs(goal * (down ? .8 : 1) - size) > .2 || Math.abs(a) + Math.abs(v) > .15 || Math.abs(offTo - off) > .01 ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => { if (!run) { last = performance.now(); run = requestAnimationFrame(frame); } };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    if (!seen) { seen = true; hx = e.clientX; hy = e.clientY; halo.classList.add("on"); tas.classList.add("on"); cap.classList.add("on"); document.documentElement.classList.add("capped"); }
    pace += e.clientX - x > 300 || x < 0 ? 0 : e.clientX - x; x = e.clientX; y = e.clientY;
    if (e.target !== over) read(e.target);
    hang(); wake();
  }, { passive: true });
  addEventListener("scroll", () => { stale = seen; if (seen) wake(); }, { passive: true });
  addEventListener("pointerdown", () => { down = true; wake(); }); addEventListener("pointerup", () => { down = false; wake(); });
  document.documentElement.addEventListener("pointerleave", () => { seen = false; halo.classList.remove("on"); tas.classList.remove("on"); cap.classList.remove("on"); document.documentElement.classList.remove("capped"); });
  /* a dialog lies above everything else, so the two move into it while it is open */
  new MutationObserver(() => { const d = $("dialog[open]") || document.body; if (halo.parentNode !== d) d.append(halo, cap, tas); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
  /* a panel opens its page wherever it is pressed */
  $$(".panel:not(.aid)").forEach(p => p.addEventListener("click", e => { if (!e.target.closest("a, button") && !String(getSelection())) $("a[href]", p)?.click(); }));
}

/* Study Abroad: top universities. The flags choose a country, its universities come out as cards. India has a page of its own */
if ($("#top-lands")) {
  const row = $("#top-lands"), out = $("#top-unis"), wish = LANDS.find(l => l.name === query.get("land") && TOP[l.name]);
  row.innerHTML = LANDS.map(l => TOP[l.name] ? `<button data-land="${l.name}" aria-pressed="false">${flag(l.name)}<span>${l.name.replace(" (Dubai)", "")}</span></button>` : `<a href="${l.page}">${flag(l.name)}<span>${l.name}</span></a>`).join("");
  const show = (name, soft) => {
    $$("button", row).forEach(b => b.setAttribute("aria-pressed", b.dataset.land === name));
    out.innerHTML = TOP[name].map(([n, city, url, list], i) => `<article class="top-uni" style="--i:${i}"><div class="head"><div><h3>${n}</h3><p>${city}</p></div>${TOP_LOGOS[n] ? `<img src="assets/unis/${TOP_LOGOS[n][0]}.webp" alt="" style="--w:${TOP_LOGOS[n][1]}rem" decoding="async">` : ""}</div><ul>${list.split(";").map(x => x.split("~")).map(([a, b]) => `<li><b>${a}</b>${b ? `<span>${b}</span>` : ""}</li>`).join("")}</ul><a class="btn line" href="${url}" target="_blank" rel="noopener">Official website</a></article>`).join("");
    if (soft && !calm) $$(".top-uni", out).forEach((x, i) => { x.animate([{ transform: "translateY(3rem)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 560, delay: i * 90, easing: "cubic-bezier(.22,.8,.2,1)", fill: "backwards" }); $$("li", x).forEach((li, k) => li.animate([{ transform: "translateX(-1.4rem)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, delay: 160 + i * 90 + k * 45, easing: "cubic-bezier(.22,.8,.2,1)", fill: "backwards" })); });
  };
  row.onclick = e => { const b = e.target.closest("button"); if (b) show(b.dataset.land, true); };
  show(wish ? wish.name : "United Kingdom");
  if (wish) { const b = $("[aria-pressed=true]", row); row.scrollLeft = b.offsetLeft - row.offsetLeft - 16; }
}

/* Staff: the organization chart. A position opens the details of the people in it */
if ($("#chart")) {
  const PICS = { cap: "M2 9.500 12 5l10 4.500L12 14ZM6 11.500V16c3 2.600 9 2.600 12 0v-4.500M22 9.500V15", sheet: "M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6", gear: "M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7ZM12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" };
  const box = $("#chart"), all = [], face = k => `<img src="assets/img/${k}-300.webp" alt="">`;
  const spot = p => `<button class="post${p.people ? " has" : ""}" data-p="${all.push(p) - 1}" aria-haspopup="dialog"><b>${p.title}</b>${p.people ? `<i>${p.people.map(face).join("")}</i>` : ""}</button>`;
  box.innerHTML = `<div class="trunk">${CHART.top.map(spot).join("")}</div><div class="arms">${CHART.parts.map((g, i) => `<section class="arm a${i}"><h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PICS[g.icon]}"/></svg>${g.name}</h3>${g.list.map(spot).join("")}</section>`).join("")}</div>`;
  $$(".post", box).forEach((x, i) => x.style.setProperty("--i", i));
  new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { box.classList.add("on"); me.disconnect(); } }, { threshold: .15 }).observe(box);
  document.body.insertAdjacentHTML("beforeend", '<dialog class="window who"><button class="shut" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div></div></dialog>');
  const w = $(".who"), body = $("div", w);
  $(".shut", w).onclick = () => w.close(); w.onclick = e => { if (e.target === w) w.close(); };
  box.onclick = e => {
    const b = e.target.closest(".post"); if (!b) return;
    const p = all[b.dataset.p];
    w.setAttribute("aria-label", p.title);
    body.innerHTML = `<h2>${p.title}</h2>${p.people ? p.people.map(k => [k, TEAM[k]]).map(([k, t]) => `<article><img src="assets/img/${k}-700.webp" alt="${t.name}"><div><h3>${t.name}</h3><p>${t.role}</p>${t.about ? `<p>${t.about}</p>` : ""}</div></article>`).join("") : "<p>Details coming soon.</p>"}`;
    w.showModal();
  };
}

/* once the page has moved, the logo at the top folds down to TPK. On phones it steps aside while the visitor reads on */
{
  const logo = $("#header .logo"); let last = scrollY;
  /* the 3D logo turns a little towards the pointer, and all the way round when the pointer or the keyboard reaches it */
  const turn = $(".turn", logo), solid = $(".obj", logo);
  if (turn && !calm) {
    let gx = 0, gy = 0, x = 0, y = 0, run = 0, spinning = false;
    const live = () => { x += (gx - x) * .09; y += (gy - y) * .09; turn.style.transform = `rotateY(${(x * 34).toFixed(1)}deg) rotateX(${(-y * 20).toFixed(1)}deg)`; run = Math.abs(gx - x) + Math.abs(gy - y) > .003 ? requestAnimationFrame(live) : 0; };
    if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", e => { gx = e.clientX / innerWidth - .5; gy = e.clientY / innerHeight - .5; run ||= requestAnimationFrame(live); }, { passive: true });
    const spin = () => { if (spinning) return; spinning = true; solid.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(360deg)" }], { duration: 1300, easing: "cubic-bezier(.5,0,.15,1)" }).finished.finally(() => { spinning = false; }); };
    logo.addEventListener("pointerenter", spin); logo.addEventListener("focus", spin);
    if ($(".loader")) { const wait = setInterval(() => { if (!$(".loader") || document.documentElement.classList.contains("lifting")) { clearInterval(wait); setTimeout(spin, 250); } }, 60); }
  }
  const fold = () => { const y = scrollY; logo.classList.toggle("small", y > 90); logo.classList.toggle("aside", innerWidth <= 760 && y > 90 && y > last); if (Math.abs(y - last) > 6 || y < 90) last = y; };
  addEventListener("scroll", fold, { passive: true }); fold();
}
