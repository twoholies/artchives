/* =========================================================================
   ✏️  EDIT ME — this is the only file you need to change.
   Save the file, refresh the page, and your changes appear.
   Tip: keep the quotes "..." and the commas at the end of each line.
   ========================================================================= */

window.SITE = {
  pageTitle: "Your Brand — Portfolio",   // text shown on the browser tab

  /* ---------- SCREEN 1: the envelope ---------- */
  topLeft:  "WWW.YOURWEBSITE.COM",
  topRight: "DESIGN PORTFOLIO",

  brand: {
    script:  "Your",    // the curly, handwritten part of your name
    sans:    "Brand",   // the clean, bold part of your name
    initial: "Y",       // the letter pressed into the wax seal
  },

  // Optional: put a logo file in the images folder and write its path here,
  // e.g. "images/my-logo.png". It replaces the letter on the seal.
  sealImage: "",

  buttons: {
    primary:     "View my work",                 // opens screen 2
    secondary:   "Get in touch",
    contactLink: "mailto:hello@yourwebsite.com", // or an Instagram / LinkedIn link
  },

  intro: "Welcome to my creative world. I blend thoughtful design with careful production to bring brands to life. Open the envelope to explore my latest projects.",
  footer: "hello@yourwebsite.com",

  /* ---------- COLORS (any CSS color: "#hex", "rgb()", or names) ---------- */
  colors: {
    envelope:     "#7d1a20",  // envelope paper
    envelopeDark: "#480b10",  // envelope edges / shadow
    wax:          "#8f1922",  // wax seal
    waxDark:      "#4a0910",  // wax seal shadow
    gold:         "#f2d79b",  // text + buttons on screen 1
    pink:         "#f3cfd7",  // folders + background on screen 2
    ink:          "#2a1619",  // dark text on screen 2
    label:        "#ffffff",  // little tab labels on the folders
  },

  /* ---------- SCREEN 2: the folders ---------- */
  work: {
    logo:        "Your Brand",
    titleSerif:  "social media",
    titleScript: "designs",

    // Add, remove or reorder projects. Each { ... } block is one folder.
    // image: put your picture in the images folder and write its path here.
    // link:  optional — a "View project" button in the pop-up ("" to hide it).
    // color: optional — a different paper color for just this folder.
    projects: [
      {
        tab: "social media posts",
        title: "Brand Launch",
        description: "A launch campaign for a lifestyle brand: feed posts, stories and a matching visual system.",
        image: "images/project-1.svg",
        link: "",
      },
      {
        tab: "we don't do blending",
        title: "Skincare Campaign",
        description: "Bold, sensory visuals for a skincare drop, built to stop the scroll.",
        image: "images/project-2.svg",
        link: "",
      },
      {
        tab: "for iconic brands",
        title: "Café Menu",
        description: "Seasonal drink promotions and a menu refresh for a coffee shop.",
        image: "images/project-3.svg",
        link: "",
      },
      {
        tab: "for female founders",
        title: "Beauty Drop",
        description: "Soft, tactile product shots and launch graphics for a founder-led beauty label.",
        image: "images/project-4.svg",
        link: "",
      },
      {
        tab: "created by me",
        title: "Strategy Guide",
        description: "An editorial lead magnet and the social campaign that promoted it.",
        image: "images/project-5.svg",
        link: "",
      },
    ],
  },
};
