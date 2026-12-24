# The Pacific Kalvin Academy website (demo)

A static website. There is nothing to install or build: open `index.html` in a browser.

- `js/data.js` holds the content that changes often: phone number, the pages in the menu, courses, universities, the slideshow and countries.
- `css/style.css` holds the design, and `js/site.js` holds the floating menu, the motion, course list, slideshows and forms.
- `assets` holds the photos, fonts and, in `assets/pages`, the page pictures shown in the big views. Each photo has smaller `.webp` copies, and every device loads the one that fits its screen.
- To change a photo, start from an original at least 2800 px wide, save its `.webp` copies in the same widths as the old ones under a new name, and list the widths in `COPIES` in `js/site.js` or in the page. Tall crops need `sizes` based on their height, or the browser loads a copy that looks soft.
- Courses are one list in `js/data.js`. A course can have a `university`, a `level` and a `fee`. The place buttons and the university menu on the Courses page come from that list by themselves.
- `BOOKS` in `js/data.js` is the bookshelf on the India, Dubai, USA and TPK Academy pages: one line is one book.
- The menu is a set of flat floating icons. Only Home shows at rest. Pointing at it, or tapping it, makes the others jump out. Pressing an icon grows it into a big view of the page, and pressing the big view opens the page. The icons are in `ICONS` in `js/site.js`, by page name.
- The page motion is at the end of `js/site.js` and `css/style.css`. Motion that follows the scrolling is plain CSS, which keeps it smooth. The globe draws the land in `js/globe.js`. The 3D logo is made of `logo-mark`, `logo-name` and `logo-line` pictures (`python .claude/logo-3d.py <large logo file>` makes them again).
- The version with the side panel is saved as `side-panel-v24`.
- There are no videos on the site for now. The video player and the sample videos are saved as `video-player`: `git checkout video-player` shows that version.
- After changing a page, remake its picture for the big view (`node .claude/previews.cjs` on the design computer).
- Earlier designs are saved as `v16`, `v17`, `v18` and `v19` (the side panel in the version 18 style): `git checkout v18` shows that version, and `git checkout main` returns to the current one.

## Before launch

- The application form (`apply.html`) is a preview and sends nothing. Set `applyUrl` in `js/data.js` once hosting and secure document storage are ready.
- Set `alwaysAnimate` to `false` in `js/data.js`, so visitors who turned animations off get a still site.
- Add the website address for the sitemap and share pictures.
