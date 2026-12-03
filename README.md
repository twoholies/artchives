# My Portfolio

An interactive portfolio with three screens:

1. **Envelope**: a wax seal that follows your mouse, plus your brand name, buttons and a short intro. Tap **View my work** or the seal to break it open.
2. **Folders**: one folder per category. On a computer, hover to slide a folder open and click to go inside. On a phone, tap once to slide it open and tap again to go inside.
   - **Folder pages**: each folder opens its own page with a stack of tilted windows, one per project. Swipe (or use the arrows) to flip through a project's pictures, and tap a window to open it with its description.
3. **Get in touch**: tap *Get in touch* (or *Contact* at the top of any page) and a new layer opens with your pick in an ornate frame, your brand name, and your social accounts.

It works on phones and computers and needs no installs or build tools.

---

## Contents
1. [Where to edit](#-where-to-edit)
2. [Uploading pictures](#-uploading-pictures)
3. [Screen 1: the envelope](#-screen-1-the-envelope)
4. [Colors](#-colors)
5. [Screen 2: folders](#-screen-2-folders)
6. [Folder pages: projects and pictures](#-folder-pages-projects-and-pictures)
7. [Screen 3: Get in touch](#-screen-3-get-in-touch)
8. [Fonts](#-fonts)
9. [Links to each page](#-links-to-each-page)
10. [Put it online with GitHub Pages](#-put-it-online-with-github-pages-free)
11. [Something looks wrong?](#-something-looks-wrong)

---

## ✏️ Where to edit

**Almost everything is in the settings block inside `index.html`.** It starts at `window.SITE = {` and ends at its closing `};`. You don't need to touch the rest of the file.

To edit it on GitHub, open `index.html`, click the ✏️ pencil, press Ctrl/Cmd + F and search for `window.SITE`. Make your change and click **Commit changes**. The site updates in about a minute.

**This repo's folders:**
- **`exclusive`**: your pictures.
- **`scribbles`**: your font files.
- The wax seal, the sample pictures and the "your pick" placeholder are built into `index.html`. In the settings they look like `"asset:seal"`.

Three rules keep the file working:
- Keep the quotes around text: `"like this"`.
- Keep the comma at the end of each line and after each `}` block.
- `//` starts a note to yourself. The website ignores everything after it on that line.

**Quick map of the settings block:**

| What you want to change | Where in the settings |
|---|---|
| Text on the browser tab | `pageTitle` |
| Small texts at the very top of the envelope | `topLeft`, `topRight` |
| Your name (curly part + bold part) | `brand.script`, `brand.sans` |
| Wax seal picture | `sealImage` |
| Letter on the drawn seal (when there's no seal picture) | `brand.initial` |
| Button texts | `buttons.primary`, `buttons.secondary` |
| Intro paragraph and bottom line on the envelope | `intro`, `footer` |
| **All colors** | `colors` |
| Logo text at the top of the inner pages | `work.logo` |
| Big title on the folders page | `work.titleSerif`, `work.titleScript` |
| **Folders** (tab, name, description, cover picture, color) | `work.folders` |
| **Projects and their pictures** | each folder's `projects` |
| Get in touch page (picture, texts, social links) | `contact` |

Any text you set to `""` (empty) is hidden on the site.

---

## 🖼 Uploading pictures

Every picture goes in two steps: upload it, then write its name in the settings block.

1. On your GitHub repo page, open the **`exclusive`** folder, then **Add file → Upload files**. Drag your pictures in and click **Commit changes**.
2. In the settings block, write the picture as `"exclusive/your-file-name.jpg"`.

Tips:
- JPG, PNG, WEBP and GIF all work. PNG with a transparent background is best for the wax seal.
- Use short file names with no spaces, like `cafe-post-1.jpg`.
- The name in the settings must match the file **exactly**, including capital letters and the ending. `Photo.JPG` and `photo.jpg` count as different files.
- Big photos make the site slow. About 2000px wide and under 1 MB each is plenty.
- Pictures written as `"asset:…"` (the seal, the samples and the "your pick" placeholder) are built into `index.html`. To use your own instead, upload it to `exclusive` and replace the whole `"asset:…"` text with `"exclusive/your-file.jpg"`.

---

## ✉️ Screen 1: the envelope

```js
pageTitle: "Your Brand — Portfolio",
topLeft:  "WWW.YOURWEBSITE.COM",
topRight: "DESIGN PORTFOLIO",

brand: {
  script:  "Your",    // curly, handwritten part of your name
  sans:    "Brand",   // clean, bold part of your name
  initial: "Y",       // letter on the drawn seal
},

sealImage: "asset:seal",   // built-in swan seal; your own: "exclusive/seal.png" ("" = drawn seal with the letter)

buttons: {
  primary:   "View my work",    // opens the folders
  secondary: "Get in touch",    // opens the Get in touch page
  contactLink: "mailto:hello@yourwebsite.com",  // only used if you delete the whole "contact" section
},

intro:  "Welcome to my creative world…",
footer: "hello@yourwebsite.com",
```

- To use only one part of your name, set the other to `""`.
- The seal works best as a square PNG with a transparent background.

---

## 🎨 Colors

All colors are in `colors`. Use any color code: `"#710A14"`, `"rgb(113,10,20)"`, or names like `"black"`.

| Name | What it colors |
|---|---|
| `envelope` | Envelope paper |
| `envelopeDark` | Envelope edges and shadow |
| `wax` / `waxDark` | Drawn wax seal and its shadow (only when there's no seal picture) |
| `gold` | Text and buttons on the envelope |
| `pink` | Background of the folders and folder pages, plus the default folder color |
| `ink` | Dark text and lines on the inner pages |
| `card` | Project windows (top bar and frame) |
| `accent` | Hover highlights and picture dots |
| `contactBg` | Background of the Get in touch page |
| `paper` | Text and frame on the Get in touch page, plus the folder tab labels |

To give one folder or one project its own color, add `color: "#710A14",` inside its block (see below).

---

## 📁 Screen 2: folders

The folders live in `work.folders`. Each `{ ... }` block is one folder, shown from left to right in the same order.

```js
work: {
  logo:        "Your Brand",      // top-left of the inner pages
  titleSerif:  "social media",    // big title, plain part
  titleScript: "designs",         // big title, curly part

  folders: [
    {
      tab: "social media posts",   // small label on the folder's tab
      title: "Social Media",       // folder name and its page title
      description: "Feed posts, stories and launch graphics.",  // shown on its page ("" to hide)
      cover: "",                   // picture on the folder front
      // color: "#710A14",         // optional: this folder's paper color
      projects: [ ... ],           // the windows inside (next section)
    },
    ...
  ],
},
```

**Folder front picture (`cover`)**
- `cover: ""` uses the first picture of the folder's first project.
- `cover: "exclusive/my-cover.jpg"` uses your own picture.

**Add a folder:** copy a whole folder block, from its `{` down to its closing `},`, and paste it where you want it in the list. Then change its texts and projects.

**Remove a folder:** delete its whole block.

**Reorder folders:** move the blocks up or down.

Five or six folders look best on a computer. More still work, but each one gets narrower.

---

## 🪟 Folder pages: projects and pictures

Each folder's `projects: [ ... ]` holds its windows. Each `{ ... }` block is one window.

```js
projects: [
  {
    title: "Brand Launch",          // name on the window's top bar
    tag: "feed + stories",          // small label when the window is open ("" to hide)
    description: "A launch campaign for…",   // text when the window is open ("" to hide)
    link: "",                       // optional "View project ↗" button, e.g. "https://behance.net/…"
    ratio: "auto",                  // window shape (see below)
    images: [
      "exclusive/cafe-post-1.jpg",
      "exclusive/cafe-post-2.jpg",
      "exclusive/cafe-post-3.jpg",
    ],
  },
  ...
],
```

**Add pictures to a project:** add lines to its `images` list. Use one line per picture, in quotes, with a comma at the end. There's no limit. People swipe or use the arrows to see them, and they appear in the order you list them.

**Add a project:** copy a whole project block, from `{` to `},`, and paste it inside the folder's `projects: [ ... ]`. Then edit it.

**Remove a project:** delete its block.

**Move a project to another folder:** cut its block and paste it into the other folder's `projects`.

**Window shape (`ratio`)**
- `"auto"`: the window takes the shape of the project's **first** picture.
- To force a shape, use `"4/5"` (portrait post), `"1/1"` (square), `"9/16"` (story), or `"16/9"` (wide).

**Extra options** you can add inside a project block:
- `fit: "contain",` shows whole pictures without cropping. This helps when a project mixes shapes.
- `color: "#B18582",` gives this window its own frame color.

**Remove the samples:** the sample pictures are built into `index.html` and look like `"asset:brand-launch-1"`. Once your own pictures are in `exclusive`, replace those lines with yours.

---

## 💌 Screen 3: Get in touch

Everything is in `contact`:

```js
contact: {
  topLine:   "let's make something together",
  leftNote:  "Design\nPortfolio",     // "\n" starts a new line
  rightNote: "by Your\nName",

  photo:      "asset:my-pick",        // your pick; your own: "exclusive/my-pick.jpg"
  photoStyle: "vintage",              // "vintage" = black & white with a red tint, "original" = real colors

  name: "",                           // "" = uses your brand name

  links: [
    { label: "Instagram", text: "@yourhandle",           url: "https://instagram.com/yourhandle" },
    { label: "TikTok",    text: "@yourhandle",           url: "https://tiktok.com/@yourhandle" },
    { label: "Email",     text: "hello@yourwebsite.com", url: "mailto:hello@yourwebsite.com" },
    { label: "Based in",  text: "Your City",             url: "" },
  ],
},
```

- **Photo:** a portrait (tall) picture fits the oval frame best. The middle of the picture is what shows.
- **Links:** `label` is the small title, `text` is what people see, and `url` is where it goes. Use `url: ""` for plain text with no link.
  - Email: `"mailto:you@email.com"`
  - Phone: `"tel:+15551234567"`
  - Any website: the full address starting with `https://`
- Add as many links as you like, or delete and reorder lines.
- Colors come from `contactBg` (background) and `paper` (text and frame).
- **Don't want this page?** Delete the whole `contact: { ... },` section. The *Get in touch* button then uses `buttons.contactLink` instead, and the *Contact* buttons disappear.

---

## 🔤 Fonts

The site uses four of your own fonts. The files live in the **`scribbles`** folder, so the site needs no font service:

| Role | Used for | Font | Set near the top of `index.html` |
|---|---|---|---|
| `--script` | Brand name, curly part of titles, logo, name on Get in touch, plus the "let's make something together" line and the two side notes | **Saint-Andrew's Queen** (your file). Roffelia is still included: to switch back, put `"Roffelia"` first in `--script`. | `--script` |
| `--sans` | Small texts, buttons, labels, descriptions | **Champagne & Limousines** (your files: regular, italic, bold, bold italic) | `--sans` |
| `--display` | "holies" (the bold part of your brand name, on the envelope and Get in touch), folder names, folder page titles | **Storybook** (your file) | `--display` |
| `--serif` | The big title on the folders page ("artchives") | **Cardinal** (your file). For fancier capitals, change `cardinal.woff2` to `cardinal-alternate.woff2` in its `@font-face` line. | `--serif` |

Champagne & Limousines' regular weight is very thin, so most text uses its **bold**. To change this, edit `font-weight: 700;` near the top of `index.html` (in `body { ... }`); `400` uses the thin regular everywhere.

### Swap in another font file of your own
1. Upload the file (`.woff2` is best; `.ttf` and `.otf` work too) into the **`scribbles`** folder.
2. Near the top of `index.html`, under "YOUR OWN FONTS", add a block (or edit an existing one):
   ```css
   @font-face { font-family: "My Font"; src: url("scribbles/my-font.ttf"); font-weight: 400; font-style: normal; font-display: swap; }
   ```
   For separate bold or italic files, add one block each with the same `font-family` and `font-weight: 700;` or `font-style: italic;`.
3. Put the name first in `--script`, `--serif` or `--sans` (a few lines further down in `index.html`):
   ```css
   --script: "My Font", "Pinyon Script", cursive;
   ```
4. Optional: at the top of `index.html`, the three `<link rel="preload" href="scribbles/...">` lines make the fonts load faster. Change the file names there too, or delete those lines.

### Use a Google font instead
1. Pick one on [fonts.google.com](https://fonts.google.com), click **Get font → Get embed code**, and paste its `<link>` lines into `index.html` just above the `<style>` line.
2. Put its name first in `--script`, `--serif` or `--sans`.

**License:** check that each font allows web use. Saint-Andrew's Queen is free for personal use, which its readme says includes websites and blogs; a donation is asked only for commercial use (things that are sold). Champagne & Limousines' license says it is free for personal use and asks for a donation to the designer for commercial use and web-embedding (see the readme that came with the font).

## 🔗 Links to each page

You can send people straight to any page:

| Address | Opens |
|---|---|
| `https://yourusername.github.io/` | The envelope |
| `…/#work` | The folders |
| `…/#folder-1`, `#folder-2`, … | A folder's page (numbered left to right) |
| `…/#contact` | Get in touch |

If you reorder your folders, their numbers change too.

---

## 🚀 Put it online with GitHub Pages (free)

1. Sign in at github.com, click **+** (top right), then **New repository**.
   - Name it `yourusername.github.io` for the address `https://yourusername.github.io`,
     or any name (e.g. `portfolio`) for `https://yourusername.github.io/portfolio`.
   - Set it to **Public**, then **Create repository**.
2. On the new repo page, click **uploading an existing file**. Drag in `index.html`, `README.md` and the `scribbles` and `exclusive` folders, then **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. Wait 1–2 minutes and refresh the page. Your site link appears at the top. 🎉

**Updating later:**
- Text and settings: open `index.html` on github.com, click the ✏️ pencil, search for `window.SITE`, edit, then **Commit changes**.
- New pictures: open the `exclusive` folder, then **Add file → Upload files**.
- The site updates in about a minute. If you don't see the change, refresh with **Ctrl + Shift + R** (Windows) or **Cmd + Shift + R** (Mac).


---

## 🩹 Something looks wrong?

| Problem | Fix |
|---|---|
| A picture doesn't show | Check that the name in the settings matches the file exactly (capital letters, `.jpg` vs `.jpeg`) and that it's inside `exclusive`. |
| The whole page is blank or stuck on the envelope | A quote or comma is probably missing in the settings block. Check the lines you changed last. Every text needs `"quotes"` and every line or block needs a comma after it. |
| A change doesn't appear online | Wait a minute, then refresh with Ctrl/Cmd + Shift + R. |
| A window has an odd shape | Set `ratio` to `"4/5"`, `"1/1"` or `"16/9"`, or add `fit: "contain",`. |
| Text is hard to read | Adjust the colors. Dark `ink` on light `pink`, and light `paper` on dark `contactBg`, read best. |

**Preview on your computer:** on the repo page click **Code → Download ZIP**, unzip it, and double-click `index.html`.
