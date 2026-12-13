<div align="center">

# Dolka: protein chocolate

**A cinematic, single-file WebGL landing page for a fictional healthy chocolate brand.**
Real-time 3D wrappers, ingredients rendered in the browser, scroll-driven storytelling and a demo shop, all in one `index.html`.

[Live demo](#-live-demo) · [Features](#-features) · [Run it locally](#-run-it-locally) · [Deploy](#-deploy-your-own-copy) · [The prompt](PROMPT.md) · [Contact](#-contact)

![Three.js](https://img.shields.io/badge/Three.js-r160-000000?logo=threedotjs&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-real--time%203D-990000?logo=webgl&logoColor=white)
![Single file](https://img.shields.io/badge/single%20file-index.html-f3ece3)
![No build needed](https://img.shields.io/badge/build-not%20required-2b8770)
![Responsive](https://img.shields.io/badge/responsive-320px%20%E2%86%92%204K-6a49a3)

<img src="screenshots/hero.jpg" alt="DOLKA hero: five protein chocolate bars on a 3D arc under a spotlight" width="100%">

</div>

> **DOLKA is a fictional brand** made as a portfolio showcase. Nothing is for sale and the cart is a demo: no payments, no sign-ups, no data collected.

---

## ✨ Live demo

**[bedirhanelcik.github.io/DOLKA](https://bedirhanelcik.github.io/DOLKA/)**

Hosted on GitHub Pages from the `main` branch. To host your own copy, see [Deploy](#-deploy-your-own-copy).

---

## 🍫 What it is

DOLKA is a healthy chocolate brand concept: **15 g protein, 2 g sugar, 70% cocoa, five flavours**. The landing page tells that story in five scroll-driven scenes. The bar you pick in the hero becomes **one 3D object that travels down the whole page**:

1. It is chosen on a 3D arc.
2. It flies into a pinned section and flips to show its nutrition panel.
3. It spins through a storm of its own ingredients.
4. It lands exactly on its own card in the shop.

Then a chocolate bar breaks apart in 3D while the protein stats count up, and a 3 pack builder lets you assemble a box.

Every product image, ingredient and chocolate piece is **generated in the browser** with Three.js. The site loads no photos or videos.

---

## 📸 Screenshots

| Intro: ingredients rush at the camera | Logo reveal |
|---|---|
| <img src="screenshots/intro-burst.jpg" alt="Intro burst of 3D chocolate pieces and fruit"> | <img src="screenshots/intro-logo.jpg" alt="Dolka script logo on deep plum"> |

| Inside: the bar flips to its nutrition panel | Ingredient storm |
|---|---|
| <img src="screenshots/nutrition.jpg" alt="3D wrapper flipped to the nutrition panel"> | <img src="screenshots/storm.jpg" alt="The bar spinning through its ingredients"> |

| The bar lands on its shop card | Break a piece: scroll-driven 3D chocolate |
|---|---|
| <img src="screenshots/shop.jpg" alt="Shop grid of five flavour cards"> | <img src="screenshots/break.jpg" alt="3D chocolate tablet breaking apart with protein stats"> |

| Build your 3 pack | Footer |
|---|---|
| <img src="screenshots/builder.jpg" alt="3 pack builder with glowing slots"> | <img src="screenshots/footer.jpg" alt="Footer with giant wordmark and credits"> |

<p align="center"><b>Mobile</b><br><img src="screenshots/mobile.jpg" alt="Four mobile screens: hero, nutrition flip, break section, builder" width="100%"></p>

---

## 🚀 Features

**3D and rendering**
- **Real-time 3D wrappers.** A puffed foil pillow geometry with crimped seals, physically based materials, a roughness/metalness map for metallic seals, a crinkle bump map and coloured rim lights that follow the active flavour.
- **Ingredients rendered in the browser.** Blueberries with a dusty bloom, a raspberry built from instanced drupelets, glossy chocolate tablets, roasted peanuts, a salted caramel cube with salt crystals, veined mint leaves and a chocolate-dipped strawberry. They're rendered once at load with soft shadows and filmic tone mapping, then reused as wrapper art and sprites.
- **Procedural packaging.** Both sides of every wrapper are drawn in code: script logo, poured chocolate waves, a 15G protein mark, a 2G sugar seal, a nutrition panel, an ingredients list and a barcode.

**Motion and storytelling**
- **Intro.** Chocolate and fruit drift in slowly, accelerate toward the camera and fill the screen. The logo then resolves from a blur and hands off smoothly to the hero.
- **Hero arc.** Bars rise in with a staggered spin. You can drag with momentum, click any bar, use the ← → keys or turn on autoplay. A feathered colour circle grows from behind the centre bar, and the title swaps letter by letter.
- **One travelling bar.** The bar moves from the hero to the pinned "Inside" section, where it flips 180° per step, then spins through the ingredient storm and lands on its shop card. Its tilt follows the card, and it squashes when clicked.
- **Break a piece.** A 4 × 3 chocolate tablet with an embossed script "D" breaks apart as you scroll, while the stats count up.
- **Smooth scrolling** on desktop, and full **reduced-motion** support (no intro, instant transitions).

**Shop and UX (demo only)**
- Fly-to-cart animations, a 3 pack builder, a live cart badge and toasts that make clear nothing is charged.
- **Fully responsive**, from 320 px phones to 4K. Phones get a bottom tab bar and a swipeable card strip.
- **Accessible basics:** semantic sections, `aria` labels, keyboard controls and `prefers-reduced-motion`.
- **Locked down:** a strict Content-Security-Policy (scripts only from the page itself and the pinned Three.js version on jsDelivr), no cookies, no storage, no forms and no tracking.

---

## 🛠 Tech stack

| | |
|---|---|
| **3D** | [Three.js](https://threejs.org) r160 (ES modules from jsDelivr), `RoomEnvironment`, `RoundedBoxGeometry`, `BufferGeometryUtils` |
| **Rendering** | WebGL, `MeshPhysicalMaterial` (clearcoat, sheen), PCF soft shadows, ACES tone mapping for the ingredient renders |
| **Textures** | 100% procedural: Canvas 2D for wrapper art, noise, bump and ORM maps |
| **Type** | [Anton](https://fonts.google.com/specimen/Anton), [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) and [Leckerli One](https://fonts.google.com/specimen/Leckerli+One) (logo), inlined as base64 |
| **Everything else** | Vanilla HTML, CSS and JavaScript: no framework, no bundler |

---

## 💻 Run it locally

### Option A: just open it (no tools needed)

1. **Download** the project: click **Code → Download ZIP** on GitHub (or use the ZIP you were given) and unzip it.
2. Double-click **`index.html`** to open it in Chrome, Edge, Firefox or Safari.

> You need an internet connection, because Three.js loads from the jsDelivr CDN. The fonts are already inside the file.

### Option B: run a local server (recommended)

Some browsers are stricter with ES modules on `file://` pages, so a tiny local server is the most reliable way to run it.

```bash
# 1. Get the code
git clone https://github.com/Bedirhanelcik/DOLKA.git
cd DOLKA

# 2. Serve the folder (pick one)
npx serve . -l 8080          # Node.js
python3 -m http.server 8080  # Python 3
```

Then open **http://localhost:8080**.

### Option C: edit the source and rebuild

`index.html` is a build output. The editable source lives in `src/`:

```bash
npm install      # installs the three font packages
npm run build    # writes a fresh index.html
npm run dev      # serves the folder on http://localhost:8080 (same as npm start)
```

You need **Node.js 18+**.

---

## 🌍 Deploy your own copy

**GitHub Pages (free)**
1. Create a new repository on GitHub, for example `dolka`.
2. Upload the contents of this folder (or `git push` it).
3. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, then choose **main** and **/ (root)**, and save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/dolka/`.

**Vercel:** import the repo. `vercel.json` already sets the build command, the `public` output directory and security headers, so leave the project settings on their defaults.

**Netlify:** drag and drop the folder onto [app.netlify.com/drop](https://app.netlify.com/drop). No build command is needed.

---

## 📁 Project structure

```
dolka/
├── index.html          ← the whole site, ready to deploy (built file)
├── src/
│   ├── index.src.html  ← editable page: HTML, CSS and JS
│   ├── studio.js       ← the 3D "studio" that renders every ingredient
│   ├── build.mjs       ← inlines the fonts and studio.js into index.html
│   └── vercel.mjs      ← copies the page and icons into public/ for Vercel
├── favicon.ico         ← browser tab icon (16/32/48 px)
├── icons/              ← PNG icons for Android, iOS and search results
├── site.webmanifest    ← app name, icons and theme colour
├── screenshots/        ← images used in this README
├── PROMPT.md           ← the original brief and every iteration prompt
├── package.json
├── vercel.json         ← Vercel build and security headers
└── README.md
```

---

## 🎨 Make it yours

Everything is driven by data at the top of the script in `src/index.src.html`:

```js
const FL = [
  { name: 'Peanut Cocoa', col: '#8a5638', bg: '#2b1a12', glow: '#e3a070', bit: 1, ing: '…' },
  { name: 'Berry Oat',    col: '#6a49a3', bg: '#2a1838', glow: '#b08cff', bit: 0, ing: '…' },
  // …
];
```

- `col` is the wrapper colour, `bg` the deep section background and `glow` the spotlight and rim-light colour.
- `bit` picks which 3D ingredient composition is printed on the wrapper. The compositions are defined in `comps` in `src/studio.js`.
- The logo is one SVG with a matching canvas version (`drawLogo`). Change its text or paths in both places.

After editing, run `npm run build`.

---

## 🧠 How it was made

DOLKA was built through **prompt-driven design**. It started from a detailed brief, then went through rounds of art direction:
- rebrand to DOLKA
- a premium dark palette and condensed type
- real 3D ingredients instead of flat drawings
- a chocolate brand concept, a new script logo and a new animated section

The full original prompt and every iteration are in **[PROMPT.md](PROMPT.md)**. Feel free to use it as a template for your own projects.

Built with AI assistance (Claude by Anthropic). Concept, art direction and iteration by **Bedirhan Elçik**.

---

## 🌐 Browser support

Latest Chrome, Edge, Firefox and Safari (desktop and mobile) with WebGL enabled. If WebGL is unavailable, the page falls back to flat product images.

---

## 📬 Contact

I design and build web experiences like this one: **landing pages, interactive 3D/WebGL sites, product showcases and web apps**. I'm open to other projects and collaborations too.

<p>
  <a href="https://www.linkedin.com/in/bedirhanelcik/"><img src="https://img.shields.io/badge/LinkedIn-Bedirhan%20El%C3%A7ik-0A66C2?logo=linkedin&logoColor=white" alt="LinkedIn: Bedirhan Elçik"></a>
  <a href="mailto:bedrhanelck@outlook.com"><img src="https://img.shields.io/badge/Email-bedrhanelck%40outlook.com-0078D4?logo=microsoftoutlook&logoColor=white" alt="Email: bedrhanelck@outlook.com"></a>
</p>

- **LinkedIn:** [linkedin.com/in/bedirhanelcik](https://www.linkedin.com/in/bedirhanelcik/)
- **Email:** [bedrhanelck@outlook.com](mailto:bedrhanelck@outlook.com)

---

## 📄 Credits

- [Three.js](https://github.com/mrdoob/three.js): MIT License
- [Anton](https://fonts.google.com/specimen/Anton), [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) and [Leckerli One](https://fonts.google.com/specimen/Leckerli+One): SIL Open Font License 1.1

<p align="center"><sub>© 2026 Bedirhan Elçik · DOLKA is a fictional brand created for a portfolio showcase.</sub></p>
