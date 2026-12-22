# The Pacific Kalvin Academy website (demo)

A static website. There is nothing to install or build: open `index.html` in a browser.

- `js/data.js` holds the content that changes often: phone number, courses, lessons, countries and programmes.
- `css/style.css` holds the design, and `js/site.js` holds the menus, slideshow, map and forms.
- `assets` holds the photos and sample videos. Each photo has smaller `.webp` copies, and every device loads the one that fits its screen.
- To change a photo, add it under a new file name and use that name in the page or in `js/data.js`. A photo without copies still works, but loads more slowly.

## Before launch

- The application form (`apply.html`) is a preview and sends nothing. Set `applyUrl` in `js/data.js` once hosting and secure document storage are ready.
- Set `alwaysAnimate` to `false` in `js/data.js`, so visitors who turned animations off get a still site.
- Replace the sample lesson titles and videos with real ones.
- Add the website address for the sitemap and share pictures.
