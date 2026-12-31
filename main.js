/* ============ Projects data ============ */
const projects = [
  {
    title: "Orchid Leaf Disease Classification",
    label: "Final Thesis", catLabel: "Deep Learning · Computer Vision",
    desc: "Image classification system using CNN and transfer learning (ResNet50) to detect orchid leaf diseases, deployed through a FastAPI backend.",
    stack: ["TensorFlow", "Keras", "ResNet50", "FastAPI"],
    img: "assets/projects/orchid-greenhouse.jpg",
    gallery: [
      ["assets/projects/orchid-greenhouse.jpg", "The orchid greenhouse research site"],
      ["assets/projects/orchid-onsite.jpg", "Working on-site in the orchid greenhouse"],
      ["assets/projects/crop-field-1.jpg", "Installing the IoT weather station and control panel in the field"],
    ],
    metric: ["94%", "test accuracy"],
    metrics: [["94%", "Test accuracy"], ["ResNet50", "Backbone"], ["Best Paper", "Conference award"]],
    overview: "My final thesis. Orchid growers often spot leaf diseases too late, when they have already spread. I built an image classifier that recognises diseased orchid leaves from a photo so problems can be caught early.",
    highlights: [
      "Prepared a labelled dataset of healthy and diseased orchid leaf images.",
      "Applied transfer learning with a pretrained ResNet50 backbone and a custom classification head.",
      "Evaluated the model on a held-out test set, reaching 94% test accuracy.",
      "Deployed the trained model behind a FastAPI service so images can be classified through an API.",
    ],
    results: "The research paper received the Best Paper Award at ICSMech 2026, the 2nd International Conference on Smart Mechatronics (Bandung, June 2026).",
    links: [["View Best Paper certificate", "assets/certificates/best-paper-icsmech-2026.pdf"]],
  },
  {
    title: "Indonesia Earthquake Dashboard",
    label: "Dashboard", catLabel: "Data Analysis · Geospatial",
    desc: "Interactive dashboard of 5,585 earthquakes of magnitude 5 and above in Indonesia since 2000: where they happen, how deep and how strong.",
    stack: ["Python", "JavaScript", "D3.js", "SVG", "USGS data"],
    img: "assets/projects/gempa-sampul.jpg",
    metric: ["5,585", "earthquakes"],
    metrics: [["5,585", "Earthquakes"], ["81%", "Shallower than 70 km"], ["2007", "Most active year"]],
    overview: "Indonesia is one of the most earthquake-prone countries in the world, but a raw catalogue is hard to read. This dashboard turns the USGS catalogue into a map, a seismograph-style timeline and a cross-section of the earth, all controlled by the same filters.",
    highlights: [
      "Data: the USGS catalogue, filtered to Indonesia with Python and grouped into 7 regions by coordinates.",
      "Map: every earthquake by location, magnitude and depth.",
      "Cross-section: how deep each earthquake starts, from Aceh to Papua.",
      "Filters: period, magnitude, depth and region, applied to the whole page.",
    ],
    results: "81% of the earthquakes are shallower than 70 km. Of the 117 that start 300 km down or deeper, 106 lie between Java and the Banda Sea, a pattern that is hard to see on an ordinary map.",
    links: [["Open the dashboard", "dashboard/gempa-indonesia.html"]],
    gallery: [
      ["assets/projects/gempa-1.jpg", "Map of earthquakes by magnitude and depth"],
      ["assets/projects/gempa-2.jpg", "Every earthquake since 2000 in one recording"],
      ["assets/projects/gempa-3.jpg", "Cross-section from Aceh to Papua by depth"],
    ],
  },
  {
    title: "Indonesia Food Price Dashboard",
    label: "Dashboard", catLabel: "Data Analysis · Public Data",
    desc: "Interactive dashboard of monthly prices for 12 staple foods in 38 provinces, from January 2021 to September 2026.",
    stack: ["Python", "JavaScript", "D3.js", "SVG", "Open data"],
    img: "assets/projects/pangan-sampul.jpg",
    metric: ["38", "provinces"],
    metrics: [["12", "Staple foods"], ["38", "Provinces"], ["69", "Months of data"]],
    overview: "Food prices differ widely between provinces and change every month. This dashboard uses official data from Indonesia's National Food Agency to compare prices across provinces, over time and against the national average.",
    highlights: [
      "Data: monthly consumer prices from January 2021 to September 2026, combined into one dataset with Python.",
      "Data quality: one price recorded at more than 10 times the national average is left out.",
      "Comparison: every province against the national average, on a tile map and in a table.",
      "Trends: monthly and yearly price changes, with filters for food, month and province.",
    ],
    results: "In September 2026, 8 of the 12 foods cost more than a year earlier. Bird's eye chilli changed the most, up 73.2%.",
    links: [["Open the dashboard", "dashboard/harga-pangan.html"]],
    gallery: [
      ["assets/projects/pangan-1.jpg", "Price of the selected food over time"],
      ["assets/projects/pangan-2.jpg", "Yearly price change for each food"],
      ["assets/projects/pangan-3.jpg", "Prices by province against the national average"],
    ],
  },
  {
    title: "Fraud Detection Analysis",
    label: "Big Data", catLabel: "Big Data · Machine Learning",
    desc: "Apache Spark pipeline for large-scale transaction analysis and anomaly classification on 284,807 credit card transactions.",
    stack: ["PySpark", "MLlib", "Streaming", "Parquet"],
    img: "assets/projects/fraud-sampul.jpg",
    metric: ["80.2%", "loss reduction"],
    metrics: [["284,807", "Transactions"], ["1 : 578", "Fraud imbalance"], ["80.2%", "Fraud-loss reduction"]],
    overview: "Credit card fraud is rare but expensive: only about 1 in 578 transactions is fraudulent. I built a distributed pipeline on Apache Spark to analyse transactions at scale and flag fraud while keeping false alarms manageable.",
    highlights: [
      "Built the data pipeline in PySpark, storing processed data in Parquet for fast analysis.",
      "Trained and compared supervised classifiers: Random Forest, Gradient-Boosted Trees and Logistic Regression.",
      "Added unsupervised K-Means anomaly detection to catch unusual patterns.",
      "Used Structured Streaming to score transactions in near real time.",
      "Tuned the decision threshold based on business cost, not just accuracy.",
    ],
    results: "The cost-optimised threshold reduced simulated fraud losses by 80.2% compared with the baseline.",
    links: [["Open the dashboard", "dashboard/deteksi-fraud.html"], ["View the code", "https://github.com/MuhammadQanitAlHijran/fraud-detection"]],
    gallery: [
      ["assets/projects/fraud-1.jpg", "Every test transaction, with frauds caught and missed"],
      ["assets/projects/fraud-2.jpg", "Total loss at each decision threshold"],
      ["assets/projects/fraud-3.jpg", "Fraud by hour of day and by transaction value"],
    ],
  },
  {
    title: "Crop Recommendation System",
    label: "Machine Learning · IoT", catLabel: "Predictive Modeling · Field Deployment",
    desc: "Recommends the optimal crop from IoT soil-sensor and weather-station data, with ranked options and calibrated confidence scores.",
    stack: ["Python", "Scikit-learn", "Pandas", "FastAPI", "IoT"],
    img: "assets/projects/crop-field-1.jpg", imgPos: "center 30%",
    metric: ["99.55%", "accuracy"],
    metrics: [["99.55%", "Accuracy"], ["100%", "Top-3 accuracy"], ["22", "Candidate crops"]],
    overview: "Farmers need to know which crop fits their land best. This system reads soil and weather data from IoT sensors in the field and recommends the most suitable crops, each with a confidence score and an agronomic explanation.",
    highlights: [
      "Used 7 field measurements as input: nitrogen, phosphorus, potassium, pH, temperature, humidity and rainfall.",
      "Modelled the problem with Gaussian Naive Bayes, which gives well-calibrated probabilities for every crop.",
      "Ranks 22 candidate crops and returns calibrated confidence scores with explanations.",
      "Served the model through a FastAPI endpoint for integration with the sensor data.",
      "Took part in the on-site installation of the IoT weather station that supplies the field data.",
    ],
    results: "99.55% accuracy and 100% top-3 accuracy: the right crop was always among the top three recommendations.",
    gallery: [
      ["assets/projects/crop-field-1.jpg", "Installing the IoT weather station and control panel in the field"],
      ["assets/projects/crop-field-2.jpg", "With the project team after the field deployment"],
    ],
  },
  {
    title: "Parkala — Smart Parking for Bandung",
    label: "Product", catLabel: "Computer Vision · Mobile",
    desc: "Parkir Pintar Kota Bandung: computer vision detects free parking spaces, and a mobile app helps drivers find, navigate to and pay for parking.",
    stack: ["YOLO", "ResNet50", "OpenCV", "React Native", "Expo", "Maps"],
    img: "assets/projects/parkala-logo.jpg",
    metric: ["91.2%", "detection accuracy"],
    metrics: [["91.2%", "Detection accuracy"], ["Live", "Slot availability"], ["Dishub", "Presented to the city"]],
    overview: "Finding a parking spot in Bandung wastes time and fuel, and on-street parking is hard to monitor. Parkala (Parkir Bandung Digital) uses computer vision to detect which spaces are free and brings it all together in a mobile app for drivers and parking attendants.",
    highlights: [
      "Detected vehicles and free parking spaces from camera images with YOLO, supported by a ResNet50 classifier.",
      "Built the driver app: a live map of parking locations with slot availability and hourly rates for cars and motorcycles.",
      "Added Scan & Park and in-app turn-by-turn navigation to the chosen parking location.",
      "Developed attendant features to handle parking sessions, invoices and printed receipts, with automatic inactivity detection and a distance check.",
      "Built an occupancy dashboard showing hourly usage and system status.",
    ],
    results: "Reached 91.2% detection accuracy, and the app was presented to officers of Dishub Kota Bandung (the city transportation agency).",
    gallery: [
      ["assets/projects/parkala-logo.jpg", "Parkala — Parkir Bandung Digital"],
      ["assets/projects/parkala-map.jpg", "Driver app: parking map with live slot availability and hourly rates"],
      ["assets/projects/parkala-nav.jpg", "Turn-by-turn navigation to the selected parking location"],
      ["assets/projects/parkala-dishub.jpg", "Presenting Parkala with Dishub Kota Bandung officers"],
    ],
  },
  {
    title: "AURA — Facial Expression Analyzer",
    label: "Web App", catLabel: "Computer Vision · Web",
    desc: "Real-time web app that recognises 7 facial expressions from a webcam or uploaded image using a custom CNN.",
    stack: ["TensorFlow", "OpenCV", "FastAPI", "CNN"],
    img: "assets/projects/aura-sampul.jpg",
    metric: ["64.5%", "7-class accuracy"],
    metrics: [["7", "Emotion classes"], ["64.5%", "Accuracy on FER-2013"], ["Real-time", "Webcam inference"]],
    overview: "AURA reads facial expressions in real time. It detects faces from a webcam or an uploaded photo and classifies them into seven emotions: angry, disgust, fear, happy, neutral, sad and surprise.",
    highlights: [
      "Trained a custom CNN on the FER-2013 dataset of 48×48 grayscale face images.",
      "Used OpenCV for face detection and drew bounding boxes on the live video.",
      "Served predictions through a FastAPI backend.",
      "The interface draws a large face that follows the reading, with an animated bar for each emotion.",
    ],
    results: "64.5% accuracy across 7 classes on FER-2013, a dataset where human-level accuracy is around 65%.",
    gallery: [
      ["assets/projects/aura-1.jpg", "A reading of Neutral at 72%, with the drawn face following it"],
      ["assets/projects/aura-2.jpg", "The seven expressions the drawn face can show"],
    ],
  },
];

/* ============ Helpers ============ */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const shot = location.search.includes("shot");
const reduced = shot || matchMedia("(prefers-reduced-motion: reduce)").matches;
if (shot) document.documentElement.classList.add("shot");

/* ============ Certificates & awards ============ */
const certificates = [
  {
    title: "Certified Associate Data Scientist (CADS)",
    issuer: "BNSP · LSP Informatika",
    date: "27 Nov 2025 · valid 3 years",
    desc: "National certificate of competence in Artificial Intelligence, qualification Ilmuwan Data Madya (Associate Data Scientist).",
    img: "assets/certificates/bnsp-associate-data-scientist.jpg",
    file: "assets/certificates/bnsp-associate-data-scientist.pdf",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford University · Coursera",
    date: "18 Jul 2025",
    desc: "Andrew Ng's course on building supervised models: linear and logistic regression, gradient descent and regularisation.",
    img: "assets/certificates/coursera-deeplearningai-supervised-ml.jpg",
    file: "assets/certificates/coursera-deeplearningai-supervised-ml.pdf",
    verify: "https://coursera.org/verify/OIMJHAX8YND9",
  },
  {
    title: "Supervised Machine Learning: Regression",
    issuer: "IBM · Coursera",
    date: "7 Aug 2025",
    desc: "IBM course on training, evaluating and regularising regression models for prediction.",
    img: "assets/certificates/coursera-ibm-supervised-ml-regression.jpg",
    file: "assets/certificates/coursera-ibm-supervised-ml-regression.pdf",
    verify: "https://coursera.org/verify/1ONKE73A68JK",
  },
  {
    title: "What is Data Science?",
    issuer: "IBM · Coursera",
    date: "22 Jul 2025",
    desc: "Foundations of data science: what data scientists do, the tools they use and how data supports decisions.",
    img: "assets/certificates/coursera-ibm-what-is-data-science.jpg",
    file: "assets/certificates/coursera-ibm-what-is-data-science.pdf",
    verify: "https://coursera.org/verify/F903J4ELRXIH",
  },
  {
    title: "Lab Assistant — Web Programming",
    issuer: "Applied Science Laboratory, Telkom University",
    date: "Odd semester 2024/2025",
    desc: "Lab assistant (Asisten Praktikum) for the Web Programming course at Telkom University's School of Applied Science.",
    img: "assets/certificates/telkom-asisten-praktikum-web.jpg",
    file: "assets/certificates/telkom-asisten-praktikum-web.pdf",
  },
];
const awards = [
  {
    title: "Best Paper Award — ICSMech 2026",
    issuer: "The 2nd International Conference on Smart Mechatronics (BRIN & Telkom University, co-sponsored by IEEE Indonesia Section)",
    date: "Bandung, 9–11 June 2026",
    desc: "Awarded for the paper “Orchid Leaf Disease Classification Using Convolutional Neural Network (CNN) and Transfer Learning Based on ResNet50” by Muhammad Qanit Al-Hijran, Hanif Fakhrurroja and Dita Pramesti.",
    img: "assets/certificates/best-paper-icsmech-2026.jpg",
    file: "assets/certificates/best-paper-icsmech-2026.pdf",
  },
];

/* ============ Thumbnails & cards ============ */
const projThumb = p => p.img
  ? `<img src="${p.img}" alt="${p.title} preview" loading="lazy"${p.imgPos ? ` style="object-position:${p.imgPos}"` : ""} />`
  : `<div class="cover" style="background:linear-gradient(135deg, ${p.cover.from}, ${p.cover.to})"><div><small>${p.cover.sub}</small>${p.cover.title}</div></div>`;
const certThumb = (c, kind) => c.img
  ? `<img class="cert-img" src="${c.img}" alt="${c.title} certificate" loading="lazy" />`
  : `<div class="mini-cert"><small>${kind}</small><b>${kind === "Award" ? "AWARD" : "CERTIFICATE"}</b><i></i><em>${c.title}</em><i></i><i class="s"></i><span class="seal"></span></div>`;

const projectCard = (p, i) => `
  <article class="card card-click" data-detail="${i}">
    <div class="card-media">${projThumb(p)}<span class="card-badge">${p.label}</span>
      ${p.metric ? `<span class="card-metric"><b>${p.metric[0]}</b>${p.metric[1]}</span>` : ""}</div>
    <div class="card-body">
      <p class="card-cat">${p.catLabel}</p>
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
      <ul class="card-stack">${p.stack.map(s => `<li>${s}</li>`).join("")}</ul>
      <button class="btn-detail" data-detail="${i}">View details <span>→</span></button>
    </div>
  </article>`;

/* full project write-up shown inside the modal */
const projectDetail = p => {
  const gal = (p.gallery || [p.img].filter(Boolean)).map(g => Array.isArray(g) ? g : [g, ""]);
  const hero = gal.length ? gal[0] : null;
  return `
  <div class="detail">
    <button class="btn-back" data-back>← All projects</button>
    <div class="detail-grid">
      <div class="detail-media">
        ${hero
          ? `<figure class="detail-main"><img id="detailMain" src="${hero[0]}" alt="${hero[1] || p.title}" /><figcaption id="detailCap">${hero[1]}</figcaption></figure>
             ${gal.length > 1 ? `<div class="detail-thumbs">${gal.map((g, k) => `<button class="${k ? "" : "active"}" data-src="${g[0]}" data-cap="${g[1]}"><img src="${g[0]}" alt="${g[1]}" /></button>`).join("")}</div>` : ""}`
          : `<div class="detail-main">${projThumb(p)}</div>`}
      </div>
      <div class="detail-text">
        <p class="card-cat">${p.catLabel}</p>

        <div class="detail-metrics">${(p.metrics || []).map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
        <h4>Overview</h4>
        <p>${p.overview}</p>
        <h4>What I did</h4>
        <ul class="detail-list">${(p.highlights || []).map(h => `<li>${h}</li>`).join("")}</ul>
        <h4>Result</h4>
        <p>${p.results}</p>
        <h4>Tech stack</h4>
        <ul class="card-stack">${p.stack.map(s => `<li>${s}</li>`).join("")}</ul>
        ${p.links ? `<div class="detail-actions">${p.links.map(([t, u]) => `<a class="btn btn-glow" href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join("")}</div>` : ""}
      </div>
    </div>
  </div>`;
};
const certCard = kind => c => `
  <article class="card">
    <div class="card-media">${certThumb(c, kind)}<span class="card-badge">${kind}</span></div>
    <div class="card-body">
      <p class="card-cat">${c.date}</p>
      <h4>${c.title}</h4>
      <p><b style="color:var(--text)">${c.issuer}</b><br>${c.desc}</p>
      ${c.file || c.verify ? `<div class="card-links">
        ${c.file ? `<a href="${c.file}" target="_blank" rel="noopener">${c.fileLabel || "View certificate"} ↗</a>` : ""}
        ${c.verify ? `<a href="${c.verify}" target="_blank" rel="noopener">Verify ↗</a>` : ""}
      </div>` : ""}
    </div>
  </article>`;

const folderData = [
  { label: "Projects", items: projects, thumb: projThumb, card: projectCard },
  { label: "Certificates", items: certificates, thumb: c => certThumb(c, "Certificate"), card: certCard("Certificate") },
  { label: "Awards", items: awards, thumb: c => certThumb(c, "Award"), card: certCard("Award") },
];

/* ============ Folders ============ */
const backPath = "M0 50 Q0 32 18 32 L150 32 Q166 32 176 20 L184 10 Q192 0 208 0 L302 0 Q320 0 320 18 L320 237 Q320 255 302 255 L18 255 Q0 255 0 237 Z";
const frontPath = "M0 18 Q0 0 18 0 L112 0 Q128 0 138 12 L146 22 Q154 32 170 32 L302 32 Q320 32 320 50 L320 165 Q320 183 302 183 L18 183 Q0 183 0 165 Z";
$("#folders").innerHTML = folderData.map((f, i) => {
  const papers = [];
  for (let k = 0; k < 3 && f.items.length; k++) papers.push(f.items[k % f.items.length]);
  return `
  <div class="folder reveal" tabindex="0" role="button" data-folder="${i}" aria-label="Open ${f.label} (${f.items.length})">
    <svg class="f-back" viewBox="0 0 320 255" aria-hidden="true">
      <defs><linearGradient id="fb${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4e5a"/><stop offset="1" stop-color="#15181f"/></linearGradient></defs>
      <path d="${backPath}" fill="url(#fb${i})" stroke="rgba(255,255,255,.14)" stroke-width="1.2"/>
    </svg>
    <div class="f-papers">${papers.map(p => `<div class="paper">${f.thumb(p)}</div>`).join("")}</div>
    <div class="f-front">
      <div class="f-front-fill"></div>
      <svg viewBox="0 0 320 183" aria-hidden="true"><path d="${frontPath}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1.2"/></svg>
      <div class="f-info"><b>${f.items.length}</b><span>${f.label}</span></div>
      <span class="f-more" aria-hidden="true">ooo</span>
    </div>
  </div>`;
}).join("");

/* ============ Language (texts live in i18n.js) ============ */
I18N.apply();
$$("[data-lang]").forEach(b => b.addEventListener("click", () => I18N.set(b.dataset.lang)));

/* ============ Modal ============ */
const modal = $("#modal");
let lastFocus = null;
const grid = $("#modalGrid"), panel = $(".modal-panel");
const showList = f => {
  $("#modalKicker").textContent = `${f.items.length} item${f.items.length > 1 ? "s" : ""}`;
  $("#modalTitle").textContent = f.label;
  grid.className = "modal-grid";
  grid.innerHTML = f.items.map(f.card).join("");
  I18N.localize(modal);
  panel.scrollTop = 0;
};
const showDetail = i => {
  const p = projects[i];
  $("#modalKicker").textContent = "Project details";
  $("#modalTitle").textContent = p.title;
  grid.className = "modal-detail";
  grid.innerHTML = projectDetail(p);
  I18N.localize(modal);
  panel.scrollTop = 0;
};
const openFolder = i => {
  showList(folderData[i]);
  lastFocus = document.activeElement;
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  $(".modal-close", modal).focus();
};
grid.addEventListener("click", e => {
  const d = e.target.closest("[data-detail]");
  if (d) return showDetail(+d.dataset.detail);
  if (e.target.closest("[data-back]")) return showList(folderData[0]);
  const t = e.target.closest(".detail-thumbs button");
  if (t) {
    $("#detailMain").src = t.dataset.src; $("#detailMain").alt = t.dataset.cap; $("#detailCap").textContent = t.dataset.cap;
    $$(".detail-thumbs button").forEach(b => b.classList.toggle("active", b === t));
  }
});
const closeModal = () => {
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocus) lastFocus.focus();
};
$("#folders").addEventListener("click", e => { const f = e.target.closest(".folder"); if (f) openFolder(+f.dataset.folder); });
$("#folders").addEventListener("keydown", e => { const f = e.target.closest(".folder"); if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openFolder(+f.dataset.folder); } });
modal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

/* ============ Timeline (education / experience) ============ */
$$(".tl").forEach(list => {
  const items = $$(".tl-item", list);
  const activate = it => items.forEach(x => x.classList.toggle("active", x === it));
  items.forEach(it => {
    it.addEventListener("mouseenter", () => { if (matchMedia("(hover: hover)").matches) activate(it); });
    it.addEventListener("click", () => activate(it));
  });
});

/* ============ Topographic background (reacts to cursor) ============ */
(() => {
  const base = $("#topo"), lit = $("#topoLit"), glow = $("#bgGlow");
  const perm = new Uint8Array(512);
  { const p = [...Array(256).keys()]; let s = 42; for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) perm[i] = p[i & 255]; }
  const grad = (h, x, y) => ((h & 1) ? x : -x) + ((h & 2) ? y : -y);
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
  const perlin = (x, y) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255; x -= Math.floor(x); y -= Math.floor(y);
    const u = fade(x), v = fade(y), a = perm[X] + Y, b = perm[X + 1] + Y;
    const n00 = grad(perm[a], x, y), n10 = grad(perm[b], x - 1, y), n01 = grad(perm[a + 1], x, y - 1), n11 = grad(perm[b + 1], x - 1, y - 1);
    const l1 = n00 + u * (n10 - n00), l2 = n01 + u * (n11 - n01);
    return l1 + v * (l2 - l1);
  };
  const field = (x, y) => perlin(x, y) + 0.5 * perlin(x * 2.1 + 5.2, y * 2.1 + 1.3) + 0.25 * perlin(x * 4.3 + 9.1, y * 4.3 + 3.7);

  const draw = () => {
    const w = base.clientWidth, h = base.clientHeight, dpr = Math.min(devicePixelRatio || 1, 1.5);
    const cell = 9, cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / cell) + 1, sc = 0.0032;
    const v = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) v[j * cols + i] = field(i * cell * sc, j * cell * sc);
    const path = new Path2D(), levels = 22;
    for (let L = 0; L < levels; L++) {
      const t = -1.1 + (2.2 * L) / levels;
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = v[j * cols + i], b = v[j * cols + i + 1], c = v[(j + 1) * cols + i + 1], d = v[(j + 1) * cols + i];
        const idx = (a > t ? 1 : 0) | (b > t ? 2 : 0) | (c > t ? 4 : 0) | (d > t ? 8 : 0);
        if (idx === 0 || idx === 15) continue;
        const x = i * cell, y = j * cell;
        const T = [x + cell * (t - a) / (b - a), y], R = [x + cell, y + cell * (t - b) / (c - b)];
        const B = [x + cell * (t - d) / (c - d), y + cell], Lf = [x, y + cell * (t - a) / (d - a)];
        const seg = (p, q) => { path.moveTo(p[0], p[1]); path.lineTo(q[0], q[1]); };
        switch (idx) {
          case 1: case 14: seg(Lf, T); break;
          case 2: case 13: seg(T, R); break;
          case 3: case 12: seg(Lf, R); break;
          case 4: case 11: seg(R, B); break;
          case 5: seg(Lf, T); seg(R, B); break;
          case 6: case 9: seg(T, B); break;
          case 7: case 8: seg(Lf, B); break;
          case 10: seg(T, R); seg(B, Lf); break;
        }
      }
    }
    for (const [cv, color, lw] of [[base, "rgba(150,170,210,0.11)", 1], [lit, "rgba(125,180,255,0.8)", 1.2]]) {
      cv.width = w * dpr; cv.height = h * dpr;
      const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke(path);
    }
  };
  draw();
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(draw, 200); });

  // cursor: spotlight on the contours + soft glow + gentle parallax
  let tx = innerWidth / 2, ty = innerHeight / 2, gx = tx, gy = ty;
  addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; });
  const loop = () => {
    gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
    const px = (gx / innerWidth - 0.5) * -24, py = (gy / innerHeight - 0.5) * -24;
    lit.style.setProperty("--mx", gx + 40 - px + "px"); lit.style.setProperty("--my", gy + 40 - py + "px");
    glow.style.transform = `translate(${gx}px, ${gy}px)`;
    base.style.transform = lit.style.transform = `translate(${px}px, ${py}px)`;
    requestAnimationFrame(loop);
  };
  if (!reduced && matchMedia("(hover: hover)").matches) loop();
})();

/* ============ Reveal & counters ============ */
const fmtCount = (el, v) => {
  const dec = +(el.dataset.dec || 0);
  return v.toLocaleString(I18N.locale, { minimumFractionDigits: dec, maximumFractionDigits: dec });
};
const countUp = el => {
  const end = +el.dataset.count, fmt = v => fmtCount(el, v);
  el.dataset.counted = "";
  if (reduced) return (el.textContent = fmt(end));
  const t0 = performance.now(), dur = 1600;
  const step = now => {
    const k = Math.min(1, (now - t0) / dur);
    el.textContent = fmt(end * (1 - Math.pow(1 - k, 4)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
addEventListener("langchange", () => $$("[data-counted]").forEach(el => { el.textContent = fmtCount(el, +el.dataset.count); }));
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  $$("[data-count]", e.target).forEach(countUp);
  io.unobserve(e.target);
}), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
  el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 0.07 + "s";
  io.observe(el);
});

/* ============ Hero photo parallax (mouse + scroll) ============ */
const layers = $$(".scene .layer");
let mx = 0, my = 0;
const applyParallax = () => {
  const sy = Math.min(scrollY, innerHeight);
  layers.forEach(l => {
    const d = +l.dataset.depth;
    l.style.transform = `translate3d(${-mx * d}px, ${-my * d * 0.6 + sy * d * 0.012}px, 0)`;
  });
};
if (!reduced) {
  $(".hero").addEventListener("pointermove", e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; applyParallax(); });
}


/* ============ Nav: pill indicator, active section, progress ============ */
const nav = $("#nav"), progress = $("#progress"), pill = $("#pill"), ind = $("#pillIndicator");
const links = $$("#pill a");
let indPlaced = false;
const moveIndicator = a => {
  if (!indPlaced) ind.style.transition = "none";
  ind.style.left = a.offsetLeft + "px"; ind.style.width = a.offsetWidth + "px";
  if (!indPlaced) { ind.offsetWidth; ind.style.transition = ""; indPlaced = true; }
};
const sectionFor = { home: "home", about: "about", experience: "experience", education: "experience", projects: "projects", skills: "skills", contact: "contact" };
const sections = $$("main section[id]");
let currentId = "";
const onScroll = () => {
  nav.classList.toggle("scrolled", scrollY > innerHeight * 0.85);
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  let cur = "home";
  for (const s of sections) if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = sectionFor[s.id] || cur;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
  if (cur !== currentId) {
    currentId = cur;
    const target = cur === "projects" ? links.find(a => a.getAttribute("href") === "#projects") : links.find(a => a.getAttribute("href") === "#" + cur);
    links.forEach(a => a.classList.toggle("active", a === target));
    if (target) moveIndicator(target);
  }
  if (!reduced && scrollY < innerHeight) applyParallax();
};
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => { const a = $("#pill a.active"); if (a) moveIndicator(a); });
addEventListener("langchange", () => { const a = $("#pill a.active"); if (a) moveIndicator(a); });
document.fonts?.ready.then(() => { const a = $("#pill a.active"); if (a) moveIndicator(a); });
onScroll();


$("#year").textContent = new Date().getFullYear();

/* screenshot helper: ?shot&detail=N opens a project detail */
if (shot) {
  const m = location.search.match(/detail=(\d+)/); if (m) { openFolder(0); showDetail(+m[1]); }
  const f = location.search.match(/folder=(\d+)/); if (f) openFolder(+f[1]);
}
