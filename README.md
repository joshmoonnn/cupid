# Cupid Doggie Spa

Website for Cupid Doggie Spa, a dog grooming business in La Habra, CA.
Built with [Vite](https://vite.dev) + [React](https://react.dev), deployed on [Netlify](https://netlify.com).

Pages: Home, Services & Prices, About, Gallery, Contact.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/joshmoonnn/cupid.git
cd cupid
npm install        # first time only
npm run dev        # opens a live preview at http://localhost:5173
```

Other commands:

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Live preview that updates as you save files    |
| `npm test`        | Runs the tests                                 |
| `npm run build`   | Builds the final site into `dist/`             |
| `npm run preview` | Serves the built `dist/` folder to check it    |

## Where things live

```
src/
  data/            <- edit business info here (no React knowledge needed)
    business.js      phone, address, hours, Instagram/Yelp links, everyday banner line
    announcements.js seasonal banner messages with start and end dates
    services.js      services, prices, add-ons
    gallery.js       list of gallery photos
    navigation.js    menu links
  pages/           <- one file per page
  components/      <- shared pieces: navbar, footer, call-to-book band
  styles/global.css  colors (at the top) and all styling
public/            <- images and files served as-is (put photos in public/gallery/)
netlify.toml       <- Netlify build settings
```

Placeholders to replace are marked `TODO` (prices, About text).

### Holiday and seasonal announcements

Edit `src/data/announcements.js`. Each entry has a `message`, a `start` and an `end`
date (`'YYYY-MM-DD'`, both included). It shows at the top of every page between those
dates and hides itself afterwards. While one is showing, the banner scrolls the
announcements together with the phone line (hover to pause). Visitors can close it with ✕. When nothing is
scheduled, the banner shows the "Reservations by phone" line from `business.js`.

### Search engines (SEO)

- Each page sets its own Google title and description in its `<PageHeader>` (or `<Seo>` on Home).
- `seo-plugin.js` builds Google business info (JSON-LD: name, address, phone, hours,
  Instagram/Yelp), `sitemap.xml` and `robots.txt` from `src/data`, so changing hours in
  `business.js` updates everything.
- The sitemap uses Netlify's site address automatically. To build it for another address,
  run `SITE_URL=https://example.com npm run build`.
- After deploying, submit `https://<your-site>/sitemap.xml` in Google Search Console.

### Add gallery photos

1. Put images in `public/gallery/` (for example `public/gallery/bella.jpg`).
2. List them in `src/data/gallery.js`:
   ```js
   export const photos = [
     { src: '/gallery/bella.jpg', alt: 'Bella the poodle after her full groom' },
   ];
   ```

### Add a page

1. Create `src/pages/NewPage.jsx`.
2. Add a `<Route path="new-page" element={<NewPage />} />` in `src/App.jsx`.
3. Add a link in `src/data/navigation.js`.

## Working with branches (Git workflow)

`main` is the live site: every push to `main` redeploys automatically on Netlify.
Make changes on a branch and merge them through a pull request:

```bash
git checkout main && git pull           # start from the latest
git checkout -b update-prices           # new branch for your change
# ...edit files, check with npm run dev...
git add -A
git commit -m "Update grooming prices"
git push -u origin update-prices
```

Then open a pull request on GitHub. Netlify builds a **Deploy Preview** link for
the PR so you can see the change before merging. When it looks right, merge it
and the live site updates in a minute or two.

## Deploying (Netlify)

Netlify reads `netlify.toml`, so no settings need typing:

- Build command: `npm run build`
- Publish directory: `dist`
- All URLs fall back to `index.html` so links like `/services` work on refresh.

First-time setup: Netlify → **Add new project** → **Import an existing project** →
**GitHub** → pick `joshmoonnn/cupid` → **Deploy**.

## Future: appointment request form

The site is set up so this can be added without restructuring:

1. Create `src/pages/Book.jsx` with the form (name, phone, dog name/breed/size, service, preferred dates).
2. Enable the reserved route in `src/App.jsx` (`/book`) and add it to `src/data/navigation.js`.
3. Add a "Request an appointment" button in `src/components/CallToBook.jsx`.
4. Handle submissions with [Netlify Forms](https://docs.netlify.com/forms/setup/) (free, no server,
   emails each request) or a Netlify Function if you later need a calendar or database.
