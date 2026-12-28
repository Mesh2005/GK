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
- `BOOKS` in `js/data.js` is the bookshelf on the India, Dubai and TPK Academy pages: one line is one book. A book with `brochure` opens the pictures in `assets/brochures`, made from the university PDFs. Pages with prices are left out on purpose.
- The Menu button at the top opens the floating icons with their names. Pointing at one shows a small preview that scrolls by itself, and pressing it opens the page. After the top of a page changes, run `node .claude/previews.cjs` to make the preview pictures again.
- The page motion is at the end of `js/site.js` and `css/style.css`. Motion that follows the scrolling is plain CSS, which keeps it smooth. The glowing wave, the loading screen, the cap pointer and the logo (`SITE.logo`: 3d is used now; both is the glass one that draws itself, draw and glass are the simpler two) are in `js/site.js` too. The site opens in dark mode; `SITE.startsDark` changes that.
- "Chat with Agent" answers by itself, without an AI service. Small talk, spelling help and answers are in `js/site.js`; the facts come from `js/data.js`. What it does not know goes to WhatsApp.
- The 3D counsellor: `js/girl.js` moves her, `assets/girl` holds her pictures (large for sharp screens, small for the rest) and `js/girl-data.js` says where each pose lies. She was made in Blender from "Rain Rig" (CC BY) Blender Foundation | studio.blender.org. The credit on the Credits page must stay. A press on her makes her follow the pointer (phones: the empty spots that are pressed), a second press sends her home. She walks when it is near, runs when it is far, and rests after a lot of running. Her voice is the browser's own speech; the small speaker button turns it off. Her lines are in `js/girl.js` (`COMING`, `WAIT`, `PHEW`, `FIT`, `TIPS`, `HELLO`).
- The site promotes physical universities, as the academy's flyer does. How the academy's own courses are taught is one line, `SITE.ownCourses` in `js/data.js`. The TPK Academy page shows the first three categories and the five courses in `PROGRAMS.main`; the other categories are behind its "More courses" link. They are all in `PROGRAMS` in `js/data.js`. Each category and each course has its own page, made by `tpk-courses.html` from the address: `?program=diplomas` or `?program=diplomas&course=accounting`. In the last five, a course can have its own `price`; one without a price shows none. Their details are in `js/details-more.js`. The page before that is saved as `academy-page-v66`, and the one with the big button as `with-aies`.
- The design before this one is saved as `clear-v30`.
- The version with the side panel is saved as `side-panel-v24`.
- There are no videos on the site for now. The video player and the sample videos are saved as `video-player`: `git checkout video-player` shows that version.
- Earlier designs are saved as `v16`, `v17`, `v18` and `v19` (the side panel in the version 18 style): `git checkout v18` shows that version, and `git checkout main` returns to the current one.

## Before launch

- The application form (`apply.html`) is a preview and sends nothing. Set `applyUrl` in `js/data.js` once hosting and secure document storage are ready.
- Set `alwaysAnimate` to `false` in `js/data.js`, so visitors who turned animations off get a still site.
- Add the website address for the sitemap and share pictures.

The map on the Study in India page is drawn by `js/india.js` (names, cities, universities) from the outlines in `js/india-map.js`.
