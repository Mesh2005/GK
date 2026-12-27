/* Small flat flags for the country lists, drawn in a 30 x 20 box. FLAGS["Germany"] is the inside of an <svg viewBox="0 0 30 20"> */
const FLAGS = (() => {
  const box = (x, y, w, h, c) => `<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}z"/>`, all = c => box(0, 0, 30, 20, c);
  const down = (a, b, c) => all(b) + box(0, 0, 10, 20, a) + box(20, 0, 10, 20, c), across = (a, b, c) => all(b) + box(0, 0, 30, 6.67, a) + box(0, 13.33, 30, 6.67, c);
  const star = (x, y, r, c, n = 5, deep = .4) => `<path fill="${c}" d="M${Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI * i / n, q = i % 2 ? r * deep : r; return `${(x + Math.sin(a) * q).toFixed(2)} ${(y - Math.cos(a) * q).toFixed(2)}`; }).join("L")}z"/>`;
  const cross = (c, w) => `<path fill="none" stroke="${c}" stroke-width="${w}" d="M10.500 0v20M0 10h30"/>`;
  const jack = `${all("#012169")}<path stroke="#fff" stroke-width="4" d="m0 0 30 20M30 0 0 20"/><path stroke="#c8102e" stroke-width="1.500" d="m0 0 30 20M30 0 0 20"/><path stroke="#fff" stroke-width="6.600" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30"/>`;
  const corner = `<svg width="15" height="10" viewBox="0 0 30 20">${jack}</svg>`;
  const half = [[0, 3.5], [1.4, 6.1], [2.6, 5.5], [1.9, 9.4], [3.9, 7.5], [4.2, 8.5], [6.6, 8.1], [5.9, 10.3], [6.8, 10.8], [3.2, 13.8], [3.6, 15], [.3, 14.6], [.3, 17]];
  const leaf = `<path fill="#d80621" d="M${[...half.map(([x, y]) => [15 + x, y]), ...[...half].reverse().map(([x, y]) => [15 - x, y])].map(p => p.join(" ")).join("L")}z"/>`;
  const bars = (x, y, turn, broken) => `<g transform="rotate(${turn} ${x} ${y})" fill="#111">${[0, 1, 2].map(i => broken[i] ? box(x - 2.4, y - 1.7 + i * 1.25, 2.2, .85, "#111") + box(x + .2, y - 1.7 + i * 1.25, 2.2, .85, "#111") : box(x - 2.4, y - 1.7 + i * 1.25, 4.8, .85, "#111")).join("")}</g>`;
  return {
    India: across("#ff9933", "#fff", "#138808") + '<circle cx="15" cy="10" r="2.600" fill="none" stroke="#000080" stroke-width=".6"/><path stroke="#000080" stroke-width=".35" d="M15 7.400v5.200M12.400 10h5.200M13.160 8.160l3.680 3.680M16.840 8.160l-3.680 3.680"/>',
    "United Kingdom": jack,
    Australia: all("#012169") + corner + star(7.5, 15, 2.5, "#fff", 7, .5) + [[22.5, 16.8, 1.4], [18.8, 9.3, 1.4], [22.5, 3.6, 1.4], [26, 8, 1.4]].map(s => star(...s, "#fff", 7, .5)).join("") + star(23.9, 10.9, .8, "#fff"),
    Canada: all("#fff") + box(0, 0, 7.5, 20, "#d80621") + box(22.5, 0, 7.5, 20, "#d80621") + leaf,
    "United States": all("#fff") + [0, 1, 2, 3, 4, 5, 6].map(i => box(0, i * 3.077, 30, 1.538, "#b22234")).join("") + box(0, 0, 12.4, 10.77, "#3c3b6e") + [0, 1, 2, 3, 4].map(r => Array.from({ length: r % 2 ? 4 : 5 }, (_, i) => `<circle cx="${1.6 + (r % 2 ? 1.15 : 0) + i * 2.3}" cy="${1.5 + r * 1.95}" r=".55" fill="#fff"/>`).join("")).join(""),
    "New Zealand": all("#012169") + corner + [[22.5, 16.2], [19.3, 8.2], [22.5, 4], [25.6, 7.4]].map(s => star(...s, 1.9, "#fff") + star(...s, 1.3, "#cc142b")).join(""),
    Germany: across("#111", "#dd0000", "#ffce00"),
    Ireland: down("#169b62", "#fff", "#ff883e"),
    Finland: all("#fff") + cross("#003580", 5),
    Sweden: all("#006aa7") + cross("#fecc02", 3.8),
    Netherlands: across("#ae1c28", "#fff", "#21468b"),
    France: down("#0055a4", "#fff", "#ef4135"),
    Italy: down("#009246", "#fff", "#ce2b37"),
    Austria: across("#ed2939", "#fff", "#ed2939"),
    Switzerland: all("#d52b1e") + box(13.2, 4.5, 3.6, 11, "#fff") + box(9.5, 8.2, 11, 3.6, "#fff"),
    Cyprus: all("#fff") + '<path fill="#d57800" d="M8.500 10.200c.7-1.200 2-.9 2.900-1.500 1-.7 2.200-.6 3.400-.7 2.600-.2 4.600-1.500 7.200-3-1 1.500-2.600 2.500-3.700 3.500.6.600.5 1.300-.3 1.500-1.400.4-2 1.900-3.700 2.100-1.600.2-2.300.9-3.600.5-1.200-.4-2.400-1.100-2.200-2.400Z"/><path fill="none" stroke="#4e5b31" stroke-width="1.100" stroke-linecap="round" d="M10.500 14c1 1.400 2.500 2.100 4.200 2.200M19.500 14c-1 1.400-2.500 2.100-4.200 2.200"/>',
    Malaysia: all("#fff") + [0, 1, 2, 3, 4, 5, 6].map(i => box(0, i * 2.857, 30, 1.429, "#cc0001")).join("") + box(0, 0, 15, 11.43, "#010066") + '<path fill="#ffcc00" d="M8.300 2.100a3.900 3.900 0 1 0 0 7.200 3.300 3.300 0 1 1 0-7.200Z"/>' + star(9.9, 5.7, 2.4, "#ffcc00", 14, .55),
    Singapore: all("#fff") + box(0, 0, 30, 10, "#ed2939") + '<path fill="#fff" d="M6.600 1.500a3.500 3.500 0 1 0 0 7 4 4 0 0 1 0-7Z"/>' + [[9, 2.6], [11, 4.1], [10.2, 6.5], [7.8, 6.5], [7, 4.1]].map(s => star(...s, .95, "#fff")).join(""),
    "United Arab Emirates (Dubai)": across("#00732f", "#fff", "#111") + box(0, 0, 7.5, 20, "#ff0000"),
    Japan: all("#fff") + '<circle cx="15" cy="10" r="6" fill="#bc002d"/>',
    "South Korea": all("#fff") + '<g transform="rotate(33.700 15 10)"><circle cx="15" cy="10" r="5" fill="#0047a0"/><path fill="#cd2e3a" d="M10 10a5 5 0 0 1 10 0 2.500 2.500 0 0 1-5 0 2.500 2.500 0 0 0-5 0Z"/></g>' + bars(6, 4.2, -56.3, [0, 0, 0]) + bars(24, 15.8, -56.3, [1, 1, 1]) + bars(24, 4.2, 56.3, [1, 0, 1]) + bars(6, 15.8, 56.3, [0, 1, 0]),
    Russia: across("#fff", "#0039a6", "#d52b1e"),
    China: all("#de2910") + star(5, 5, 3, "#ffde00") + [[10, 2], [12, 4], [12, 7], [10, 9]].map(s => star(...s, 1, "#ffde00")).join(""),
    Philippines: box(0, 0, 30, 10, "#0038a8") + box(0, 10, 30, 10, "#ce1126") + '<path fill="#fff" d="M0 0l17.300 10L0 20z"/>' + star(5.8, 10, 3.2, "#fcd116", 8, .5) + star(1.7, 3.2, 1, "#fcd116") + star(1.7, 16.8, 1, "#fcd116") + star(14.6, 10, 1, "#fcd116"),
    Georgia: all("#fff") + box(13, 0, 4, 20, "#ff0000") + box(0, 8, 30, 4, "#ff0000") + [[6.5, 4], [23.5, 4], [6.5, 16], [23.5, 16]].map(([x, y]) => box(x - .7, y - 2.2, 1.4, 4.4, "#ff0000") + box(x - 2.2, y - .7, 4.4, 1.4, "#ff0000")).join(""),
    Ukraine: box(0, 0, 30, 10, "#0057b7") + box(0, 10, 30, 10, "#ffd700"),
    Latvia: all("#9d2235") + box(0, 8, 30, 4, "#fff"),
    Lithuania: across("#fdb913", "#006a44", "#c1272d"),
    Poland: box(0, 0, 30, 10, "#fff") + box(0, 10, 30, 10, "#dc143c"),
    Bangladesh: all("#006a4e") + '<circle cx="13.500" cy="10" r="6" fill="#f42a41"/>',
    Portugal: all("#da291c") + box(0, 0, 12, 20, "#046a38") + '<circle cx="12" cy="10" r="4" fill="#ffe900"/><path fill="#fff" stroke="#da291c" stroke-width=".9" d="M9.800 7.600h4.400v3.200a2.200 2.200 0 0 1-4.400 0z"/>',
    Slovenia: across("#fff", "#005da4", "#ed1c24") + '<path fill="#005da4" stroke="#ed1c24" stroke-width=".5" d="M5.500 3.500h5v4.600c0 2-1.500 3-2.500 3.500-1-.5-2.500-1.500-2.500-3.500z"/><path fill="#fff" d="m6 9.300 1-1.500.5.700L8 6.800l.5 1.700.5-.7 1 1.500L8 11z"/>',
    Slovakia: across("#fff", "#0b4ea2", "#ee1c25") + '<path fill="#ee1c25" stroke="#fff" stroke-width=".8" d="M5 4.800h8v6c0 2.700-2.600 4.300-4 5-1.400-.7-4-2.300-4-5z"/><path fill="none" stroke="#fff" stroke-width=".9" d="M9 6.200v7M7.300 7.700h3.400M6.700 9.700h4.600"/><path fill="#0b4ea2" d="M6.300 13c.8-.9 1.700-.6 2.700-1.300 1 .7 1.900.4 2.700 1.300-.8 1.100-1.800 1.800-2.700 2.300-.9-.5-1.900-1.200-2.700-2.300z"/>',
    Estonia: across("#0072ce", "#111", "#fff"),
    "Bosnia & Herzegovina": all("#002395") + '<path fill="#fecb00" d="M8.500 0h17v20z"/>' + [0, 1, 2, 3, 4, 5, 6].map(i => star(5.6 + i * 2.8, .8 + i * 3.1, 1.2, "#fff")).join(""),
    "Hong Kong": all("#de2910") + [0, 72, 144, 216, 288].map(a => `<path fill="#fff" transform="rotate(${a} 15 10)" d="M15 9.600c-2.300-1.600-2.300-4.600.6-6 2.300 1.500 1.800 4.400-.6 6z"/>`).join(""),
    Belgium: down("#111", "#fdda24", "#ef3340")
  };
})();
const flag = name => `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${FLAGS[name]}</svg>`;
