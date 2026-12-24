# Capello Salons & Spa — upgraded website

A faithful rebuild of the `capelloo.netlify.app` concept site, organised as a
proper multi-file project, with every business detail corrected and re-verified
against public listings in **December 2026**.

The design system is replicated from the original build (same ink `#0d0d0f` /
paper `#f6f3ee` / Capello red `#d2271f` palette, Fraunces · Manrope · Baloo 2
type, eyebrow / u-sweep / grain treatments), the same hash routes
(`#/salons`, `#/salons/eternity-mall`, `#/book` …), and the same content —
with the corrections below.

## Run locally

```bash
node scripts/fetch-images.mjs     # one-time: downloads the photo bundle (js/images-*.js)
python3 -m http.server 8080       # then open http://localhost:8080
# — or just open index.html in a browser
```

`node scripts/fetch-images.mjs` fills in the three generated photo files
(about 3 MB, kept out of git — see `​.gitignore`). Without them the site still
runs; only the photos are missing.

## Deploy

**Vercel** — Import the repo at vercel.com/new → framework preset "Other".
`vercel.json` already sets the build command that pulls the photo bundle at
deploy time. No other settings needed.

**Netlify** — Import the repo (or drag the prepared folder at
app.netlify.com/drop). `netlify.toml` sets the same build command and
publish directory.

Google Fonts (Fraunces, Manrope, Baloo 2) is the only external dependency;
the site falls back to system fonts offline.

## Structure

```
capello-website/
├── index.html              SPA shell — mounts header/footer, loads modules
├── css/
│   └── styles.css          design system (tokens, components, utilities)
├── js/
│   ├── data.js             ← ALL business content lives here (branches,
│   │                          menus, programmes, products, contact desks).
│   │                          Edit this file to update any detail.
│   ├── ui.js               icons, wordmark, header, footer, card builders
│   ├── app.js              hash router + boot
│   ├── images-1/2/3.js     25 photos embedded as base64 data-URIs, split
│   │                       into three ~1 MB files (generated at build,
│   │                       kept out of git)
│   └── pages/
│       ├── home.js         #/
│       ├── salons.js       #/salons directory + #/salons/:slug detail pages
│       ├── services.js     #/services + #/reserve
│       ├── academy.js      #/academy
│       ├── products-about.js  #/products (Keramelon) + #/about
│       ├── contact.js      #/contact (desked enquiry → WhatsApp)
│       └── book.js         #/book (5-step booking → WhatsApp handoff)
├── scripts/
│   └── fetch-images.mjs    downloads js/images-*.js at deploy/clone time
├── netlify.toml            deploy config
├── vercel.json             deploy config
└── README.md
```

## Swapping a photo

Every photo lives inside `js/images-1.js` / `-2.js` / `-3.js` as a base64
data-URI keyed by name (e.g. `"branch-eternity": "data:image/webp;base64,…"`).
To replace one, convert the new file:

```bash
python3 - <<'PY'
import base64
n = "branch-eternity"   # the key you want to replace
raw = open("new-photo.webp", "rb").read()
print(f'"{n}": "data:image/webp;base64,{base64.b64encode(raw).decode()}"')
PY
```

and swap the string in place. Alternatively, put a real file at
`images/branch-eternity.webp` and delete that key from the generated file —
the `IMG()` resolver in `js/data.js` falls back to the `images/` folder when
no data-URI exists.

## Corrections applied (vs the October 2026 concept)

| # | What changed | Why / source |
|---|---|---|
| 1 | **Shivaji Nagar (Cement Road) removed** from the directory | JustDial lists the address as "Closed Down" |
| 2 | **Capello Reserve — Ram Nagar added** (+91 96074 99777, near Lokmanya Metro) | Official launch posts, Nov 2026; the Reserve format moved from Shivaji Nagar |
| 3 | **Capello Salon — Jaripatka added** (Shop F2, Ginger Square, 440014 · +91 96070 16777 · 4.4★ Magicpin) | Trading since ~2018, missing from the concept entirely |
| 4 | **Hudkeshwar now carries its verified phone** +91 96738 24777 | Official launch post (opened 18 May 2026, Nasre Sabhagruha, Dubey Nagar) |
| 5 | **Official central lines + email added everywhere**: +91 98209 93881 · +91 70309 54802 · capello.ho@gmail.com | Published on capellosalonacademy.com; the concept never showed them |
| 6 | **Academy line corrected** to +91 70309 54802 (concept used the Trimurti Nagar DINGG number) | @capello.academy Instagram bio |
| 7 | **Academy campus address** added: Lotus Plaza Building, Gokulpeth | Official admission posts |
| 8 | **Official course board added** to the academy page — 7 courses incl. the L'Oréal Professionnel ARTH course | capellosalonacademy.com course board; ARTH affiliation confirmed via the academy's Instagram |
| 9 | **Eternity Mall rating re-verified**: 4.3 · 2,189 JustDial reviews (was 2,152) | JustDial, Dec 2026 |
| 10 | **Ratings carry their month** (`ratingAsOf`) so nothing reads fresher than it is | JustDial / Magicpin |
| 11 | **Keramelon Kera-Plastia Shampoo** — verified Amazon price ₹1,520 added | Amazon.in listing |
| 12 | **Counts updated**: 12 salons (11 Nagpur + 1 Gadchiroli), 3 Reserve addresses — home, salons, footer, about timeline | Branch audit, Dec 2026 |
| 13 | Salons page honesty note explains the Shivaji Nagar closure | JustDial |
| 14 | Careers number kept: +91 80075 67804 / 05 | Official hiring posts (verified) |

## Where to edit what

- Branch details, ratings, phones → `js/data.js` → `BRANCHES` / `ACADEMY`
- Services & prices → `js/data.js` → `SERVICES`
- Combo rituals → `js/data.js` → `COMBOS`
- Academy tracks → `js/data.js` → `PROGRAMMES` / `OFFICIAL_COURSES`
- Keramelon products → `js/data.js` → `KERAMELON`
- Contact desks (WhatsApp routing) → `js/data.js` → `DESKS` / `SITE`
- Colours & type → `css/styles.css` → `:root`
