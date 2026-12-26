# The Pacific Kalvin Academy website (demo)

A static website. There is nothing to install or build: open `index.html` in a browser.

- `js/data.js` holds the content that changes often: phone number, the pages in the menu, courses, universities and countries.
- In `js/data.js`, `LANDS` is the list of all 21 countries (the globe, the world map, the boarding pass and the course finder), `AREAS` is the list of 10 subject areas on the boarding pass, the Courses page and the finder and `TOTALS` holds the three rolling numbers.
- `country.html?to=Germany` is one page for every country that has no universities on the site yet. Give a country in `LANDS` a `page` to send it to a page of its own.
- `js/flags.js` draws the flags and `js/map.js` the flat world map. The button in the header switches between light and dark; the dark colours are the `.dark` rules in `css/style.css`.
- `css/style.css` holds the design, and `js/site.js` holds the floating menu, the motion, the boarding pass, the course finder and the forms.
- `assets` holds the staff photos, logos, brochures and the small pictures of the pages. The client wants no stock photos.
- To change a staff photo, save its `.webp` copies in the same widths as the old ones under a new name.
- Courses are one list in `js/data.js`. A course can have a `university` and a `level`. The place buttons and the university menu on the Courses page come from that list by themselves.
- `BOOKS` in `js/data.js` is the bookshelf on the India, Dubai, USA and TPK Physical Academy pages: one line is one book. A book with `brochure` opens the pictures in `assets/brochures`, made from the university PDFs. Pages with prices are left out on purpose.
- The menu is a set of flat floating icons. Only Home shows at rest. Pointing at it, or tapping it, makes the others jump out. Pointing at an icon opens a message bubble with its page inside, small. It grows until it nearly fills the screen, the mouse wheel scrolls the live page in it, and pressing it opens the page. After the top of a page changes, run `node .claude/previews.cjs` to make the pictures again. "Chat with Agent" is an automatic keyword chat: it answers from `COURSES`, `BOOKS`, `COUNTRIES` and `QUESTIONS`, and hands over to WhatsApp. The icons are in `ICONS` in `js/site.js`, by page name.
- The page motion is at the end of `js/site.js` and `css/style.css`. Motion that follows the scrolling is plain CSS, which keeps it smooth. The globe draws the land in `js/globe.js`. The 3D logo is made of `logo-mark`, `logo-name` and `logo-line` pictures (`python .claude/logo-3d.py <large logo file>` makes them again).
- The version with the side panel is saved as `side-panel-v24`.
- There are no videos on the site for now. The video player and the sample videos are saved as `video-player`: `git checkout video-player` shows that version.
- Earlier designs are saved as `v16`, `v17`, `v18` and `v19` (the side panel in the version 18 style): `git checkout v18` shows that version, and `git checkout main` returns to the current one.

## Before launch

- The application form (`apply.html`) is a preview and sends nothing. Set `applyUrl` in `js/data.js` once hosting and secure document storage are ready.
- Set `alwaysAnimate` to `false` in `js/data.js`, so visitors who turned animations off get a still site.
- Add the website address for the sitemap and share pictures.
