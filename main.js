/* Site behaviour. You normally don't need to edit this file —
   change js/config.js instead. */
(() => {
  const S = window.SITE || {};
  const $ = (sel) => document.querySelector(sel);
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  const root = document.documentElement;

  /* ---------- apply settings ---------- */
  const colorVars = {
    envelope: "--envelope", envelopeDark: "--envelope-dark", wax: "--wax", waxDark: "--wax-dark",
    gold: "--gold", pink: "--pink", ink: "--ink", label: "--label",
  };
  Object.entries(S.colors || {}).forEach(([k, v]) => {
    if (colorVars[k] && v) root.style.setProperty(colorVars[k], v);
  });

  document.querySelectorAll("[data-text]").forEach((el) => {
    const v = get(el.dataset.text);
    if (v == null || v === "") el.hidden = true;
    else el.textContent = v;
  });
  if (S.pageTitle) document.title = S.pageTitle;

  const contact = $("#contactBtn");
  if (S.buttons && S.buttons.contactLink) contact.href = S.buttons.contactLink;
  else contact.hidden = true;

  const seal = $("#seal");
  if (S.sealImage) {
    seal.querySelector(".seal-img").src = S.sealImage;
    seal.classList.add("has-img");
  }

  /* ---------- build folders ---------- */
  const projects = (S.work && S.work.projects) || [];
  const wrap = $("#folders");
  projects.forEach((p, i) => {
    const f = document.createElement("article");
    f.className = "folder" + (i === 0 ? " active" : "");
    f.style.setProperty("--i", i);
    if (p.color) f.style.setProperty("--folder", p.color);
    f.tabIndex = 0;
    f.setAttribute("role", "listitem");
    f.setAttribute("aria-label", p.title || p.tab || "Project " + (i + 1));
    f.innerHTML =
      '<div class="folder-strip"><span class="folder-tab"><span class="tab-label"></span></span></div>' +
      '<div class="folder-media"><img alt="" loading="lazy">' +
      '<div class="folder-caption"><span class="fc-title"></span><span class="fc-open">Open ↗</span></div></div>';
    const label = f.querySelector(".tab-label");
    if (p.tab) label.textContent = p.tab; else label.hidden = true;
    const img = f.querySelector("img");
    img.src = p.image || "";
    img.alt = p.title || "";
    f.querySelector(".fc-title").textContent = p.title || "";
    wrap.appendChild(f);
  });
  const folders = [...wrap.children];

  let active = 0;
  const setActive = (i) => {
    if (!folders.length) return;
    active = (i + folders.length) % folders.length;
    folders.forEach((f, j) => f.classList.toggle("active", j === active));
  };

  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  folders.forEach((f, i) => {
    if (canHover) f.addEventListener("mouseenter", () => setActive(i));
    // first tap opens the folder, second tap shows the project
    f.addEventListener("click", () => (i === active ? openLightbox(i) : setActive(i)));
    f.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); }
    });
    // keyboard (Tab) focus expands the folder; mouse/touch focus is handled by click
    f.addEventListener("focus", () => { if (f.matches(":focus-visible")) setActive(i); });
  });

  /* ---------- open / close the envelope ---------- */
  const cover = $("#cover"), work = $("#work"), body = document.body;
  let settleTimer;
  const render = () => {
    const open = location.hash === "#work";
    body.classList.toggle("is-open", open);
    body.classList.remove("settled");
    clearTimeout(settleTimer);
    if (open) settleTimer = setTimeout(() => body.classList.add("settled"), 2600);
    cover.inert = open;
    work.inert = !open;
  };
  let openedHere = false;
  const open = () => { openedHere = true; location.hash = "work"; };
  const close = () => {
    if (openedHere) { openedHere = false; history.back(); }   // phone back button works too
    else { history.replaceState(null, "", location.pathname + location.search); render(); }
  };
  window.addEventListener("hashchange", render);
  render();

  $("#openBtn").addEventListener("click", open);
  seal.addEventListener("click", open);
  $("#backBtn").addEventListener("click", close);

  // seal follows the mouse in 3D
  if (canHover) {
    const sb = seal.querySelector(".seal-body");
    cover.addEventListener("pointermove", (e) => {
      const r = seal.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      const y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      sb.style.setProperty("--ry", (x * 35).toFixed(2) + "deg");
      sb.style.setProperty("--rx", (-y * 35).toFixed(2) + "deg");
    });
    cover.addEventListener("pointerleave", () => {
      sb.style.setProperty("--ry", "0deg");
      sb.style.setProperty("--rx", "0deg");
    });
  }

  // arrow keys move between folders
  document.addEventListener("keydown", (e) => {
    if (!body.classList.contains("is-open") || lb.open) return;
    if (e.key === "ArrowRight") { setActive(active + 1); folders[active].focus(); }
    if (e.key === "ArrowLeft")  { setActive(active - 1); folders[active].focus(); }
  });

  /* ---------- project pop-up ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbLink = $("#lbLink");
  let lbIndex = 0;
  const fill = (i) => {
    lbIndex = (i + projects.length) % projects.length;
    const p = projects[lbIndex];
    lbImg.classList.remove("swap"); void lbImg.offsetWidth; lbImg.classList.add("swap");
    lbImg.src = p.image || "";
    lbImg.alt = p.title || "";
    $("#lbTag").textContent = p.tab || "";
    $("#lbTag").hidden = !p.tab;
    $("#lbTitle").textContent = p.title || "";
    $("#lbDesc").textContent = p.description || "";
    lbLink.hidden = !p.link;
    if (p.link) lbLink.href = p.link;
    $("#lbCount").textContent = String(lbIndex + 1).padStart(2, "0") + " / " + String(projects.length).padStart(2, "0");
    setActive(lbIndex);
  };
  function openLightbox(i) { fill(i); lb.showModal(); }
  $("#lbPrev").addEventListener("click", () => fill(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => fill(lbIndex + 1));
  $("#lbClose").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") fill(lbIndex + 1);
    if (e.key === "ArrowLeft") fill(lbIndex - 1);
  });
  lb.addEventListener("close", () => folders[active] && folders[active].focus());
})();
