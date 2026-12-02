# My Portfolio

A two-screen interactive portfolio:

1. **Envelope**: a wax seal that follows your mouse, plus your brand name and buttons. Tap **View my work** or the seal to break it open.
2. **Folders**: file folders with tab labels. Hover or tap one to pull it open, then tap again to see the project in a pop-up with next/previous arrows.

It works on phones and computers, and needs no installs or build tools.

## ✏️ How to edit (everything is in one file)

Open **`js/config.js`**. In it you can change:

| What | Where in `config.js` |
|---|---|
| Your name (curly part + bold part) | `brand.script`, `brand.sans` |
| Letter on the wax seal | `brand.initial` (or use your logo: `sealImage: "images/logo.png"`) |
| Button text and contact link | `buttons` |
| Intro paragraph and footer | `intro`, `footer` |
| **All colors** | `colors` |
| Folder page title | `work.titleSerif`, `work.titleScript` |
| **Projects / pictures** | `work.projects`: one `{ ... }` block per folder |

### Swapping pictures
1. Put your image (JPG, PNG or WEBP) in the **`images`** folder, e.g. `images/my-post.jpg`.
2. In `config.js`, set that project's `image: "images/my-post.jpg"`.
3. Tall (portrait) images look best, about 4:5 or 9:16.

To **add a folder**, copy a whole `{ ... },` block inside `projects` and edit it. To **remove** one, delete its block.

To change fonts, edit the Google Fonts link in `index.html` and the `--script`, `--serif` and `--sans` lines at the top of `css/style.css`.

## 🚀 Put it online with GitHub Pages (free)

1. Sign in at github.com → click **+** (top right) → **New repository**.
   - Name it `yourusername.github.io` for the address `https://yourusername.github.io`,
     or any name (e.g. `portfolio`) for `https://yourusername.github.io/portfolio`.
   - Set it to **Public** → **Create repository**.
2. On the new repo page click **uploading an existing file**. Drag in **everything inside this folder**
   (`index.html`, `css`, `js`, `images`, `.nojekyll`, `README.md`) → **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**,
   branch **main**, folder **/ (root)** → **Save**.
4. Wait 1–2 minutes, refresh the page, and your site link appears at the top. 🎉

**Updating later:** open `js/config.js` on github.com → click the ✏️ pencil → edit → **Commit changes**.
To upload new pictures: open the `images` folder → **Add file → Upload files**. The site updates in about a minute.

## Preview on your computer
Double-click `index.html` to open it in your browser.
