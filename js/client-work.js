/**
 * Client work at Horizon View: an index of clients beside one open case file.
 * Facts and screens come from the public case studies on horizonview.global.
 */

const CLIENT_SITE = "https://horizonview.global/projects";
const CLIENT_IMAGES = "assets/images/clients";

// Each shot is [caption, width, height, mount colour, crop?]. Image files are
// named <id>-<n>.webp, with -m (print) and -t (contact sheet) sizes.
// Shots with a crop position fill the print; the rest sit whole on the mount.
// Add `part: "..."` to a client to show a "my part" note above the problem.
const CLIENT_WORK_DATA = [
  {
    id: "jaspreet",
    title: "Jaspreet Singh Chawla",
    kind: "film & photo portfolio",
    place: "Mumbai, India",
    problem: "A cinematographer whose work is mostly vertical video needed to show all of it without a cluttered reel dump.",
    built: [
      "A dense wall of playing vertical reels",
      "Full-width footage and a book-style volume of stills",
      "A 3D inventory of his camera kit you can turn around"
    ],
    stack: ["Next.js", "React", "Three.js"],
    page: "jaspreet-singh-chawla",
    shots: [
      ["Videography reel wall", 1100, 610, "#795258", "50% 50%"],
      ["Cover", 1600, 1200, "#2c0002", "50% 40%"],
      ["Stills photo book", 1140, 760, "#eeebe6"],
      ["About page and 3D kit", 1600, 900, "#f2efe8"],
      ["Choosing an area of work", 1600, 900, "#f2efe8"]
    ]
  },
  {
    id: "elite-fleet",
    title: "Elite Fleet",
    kind: "rental CRM & B2B portal",
    place: "Dubai, UAE",
    problem: "The same luxury car can be wanted for a weekend or for a year, and every handover has to be recorded before a deposit goes back.",
    built: [
      "One fleet record, one booking calendar, one finance ledger",
      "A portal where companies book at their own rates",
      "Fuel, mileage and condition logged at both ends of a rental"
    ],
    page: "elite-fleet",
    shots: [
      ["Fleet records", 870, 576, "#f6f7f3", "0% 50%"],
      ["The website", 1600, 900, "#0d1306", "50% 50%"],
      ["Availability calendar", 870, 576, "#f9f9f5", "0% 50%"],
      ["Corporate leases", 875, 420, "#f9f8f4"],
      ["Return inspection and deposits", 870, 576, "#fbf9f6", "0% 50%"]
    ]
  },
  {
    id: "branded-doctor",
    title: "Branded Doctor",
    kind: "agency website",
    problem: "Doctors are short on time and wary of marketing. The site had to explain eight services without becoming a list.",
    built: [
      "A page that follows the patient's journey, not the service list",
      "A specialty picker that previews a doctor's own site",
      "Every section leads to one action: book a strategy call"
    ],
    page: "branded-doctor",
    shots: [
      ["Cover", 1600, 1200, "#e8e9f4", "50% 40%"],
      ["Search, from the patient's side", 1400, 875, "#f7f6f2"],
      ["Services under one roof", 1400, 875, "#f7f6f2"],
      ["Specialty picker", 1400, 875, "#ffffff"],
      ["The five-step timeline", 1400, 875, "#182255"]
    ]
  },
  {
    id: "hem-engineers",
    title: "Hem Engineers",
    kind: "company website",
    place: "Ahmedabad, India",
    problem: "A power-line and substation contractor needed to show specialist work clearly to the companies that hire it.",
    built: [
      "Service pages for lines, substations and cabling",
      "A project portfolio you can filter by status and work type",
      "Engineering drawings generated in code as illustrations"
    ],
    stack: ["Astro", "TypeScript"],
    page: "hem-engineers",
    link: "Hem Engineers at Horizon View ↗",
    shots: [
      ["Homepage", 1280, 800, "#374148"],
      ["Services, with drawings made in code", 1280, 800, "#fdfefe"],
      ["Underground cabling", 1280, 800, "#fefefe"],
      ["Cover", 1600, 900, "#956a59", "22% 50%"]
    ]
  },
  {
    id: "hem-crm",
    title: "Hem Engineers CRM",
    kind: "custom CRM",
    place: "Ahmedabad, India",
    problem: "Sales, site teams, procurement and management each needed a different view of the same job, all at once.",
    built: [
      "One application from tender to site work and billing",
      "Stores, dispatch, finance and approvals in the same place",
      "Alerts for expiring compliance records"
    ],
    page: "hem-engineers",
    shots: [
      ["Executive dashboard", 875, 583, "#f4f1ee", "0% 50%"],
      ["Warehouse and stores", 1600, 900, "#e7eaef"],
      ["Workforce and search", 1090, 668, "#cabdbd"]
    ]
  },
  {
    id: "sp-usa",
    title: "S&P USA",
    kind: "commerce platform",
    place: "India",
    problem: "A healthcare brand selling to shops and to shoppers had to verify retailers, keep them reordering and support both.",
    built: [
      "One catalogue with separate retailer and shopper journeys",
      "Retailer licences checked at sign-up",
      "A rewards club and wallet shown where orders happen"
    ],
    page: "sandp-usa",
    shots: [
      ["Cover", 1600, 1200, "#e9e2d8", "50% 55%"],
      ["Verified retailer onboarding", 1140, 760, "#ede6dd", "0% 50%"],
      ["Sunny Club rewards", 1140, 760, "#ede6dd", "0% 50%"],
      ["Product catalogue", 1140, 760, "#ede6dd", "0% 50%"],
      ["Rewards wallet", 1140, 760, "#ede6dc", "0% 50%"]
    ]
  },
  {
    id: "amaira",
    title: "Amaira",
    kind: "ERP, CRM & Android app",
    place: "India",
    problem: "A bathware brand sells through dealers, builders and plumbers, each with their own pricing, stock and credit.",
    built: [
      "One workspace for sales, stock, dispatch and collections",
      "Referral rewards for plumbers and masons",
      "An Android app for the field sales team"
    ],
    page: "amaira",
    shots: [
      ["Warehouses and stock", 870, 580, "#f6f7f9", "0% 50%"],
      ["Cover", 1600, 900, "#6da5ce", "0% 50%"],
      ["Field app and product catalogue", 1600, 900, "#1c1b19"]
    ]
  },
  {
    id: "woohoo-media",
    title: "Woohoo Media",
    kind: "agency website",
    place: "India",
    problem: "Reach and speed are hard to show with words. The site had to feel as loud as the content the agency puts out.",
    built: [
      "Phone-shaped cards that make the page feel like a feed",
      "A filterable gallery of 29 owned social pages",
      "A rolling greeting in eleven Indian languages"
    ],
    page: "woohoo-media",
    shots: [
      ["Cover", 1600, 900, "#330781", "50% 50%"],
      ["Network numbers", 1400, 875, "#07040d"],
      ["Owned pages gallery", 1400, 875, "#0e0717"],
      ["The campaign process", 1400, 875, "#0e0717"],
      ["On a phone", 900, 1125, "#1c0b2f"]
    ]
  },
  {
    id: "rna-regency-park",
    title: "RNA Regency Park",
    kind: "society admin portal",
    problem: "Close to 500 member records, kept by committee members who are not technical, that have to stay accurate and private.",
    built: [
      "Three sections only: members, employees, contacts",
      "Instant search, CSV import and export",
      "A calm look that suits a residential society"
    ],
    page: "rna-regency-park",
    shots: [
      ["Member management, sample data", 1512, 747, "#d3d0c6", "0% 50%"],
      ["Admin login", 1600, 900, "#322b20", "50% 50%"],
      ["Adding a member", 1512, 747, "#2a2927"],
      ["Employees, sample data", 1512, 747, "#d0cec4", "0% 50%"],
      ["Important contacts, sample data", 1512, 743, "#d0cec4", "0% 50%"]
    ]
  }
];

class ClientFiles {
  constructor(root) {
    this.root = root;
    this.tabs = [];
    this.files = [];
    this.current = -1;
    this.shot = CLIENT_WORK_DATA.map(() => 0);
  }

  static src(client, n, size = "") {
    return `${CLIENT_IMAGES}/${client.id}-${n + 1}${size}.webp`;
  }

  init() {
    this.root.innerHTML = `
      <div class="case-index paste" style="--r:-0.8deg">
        <span class="tape tape-top" aria-hidden="true"></span>
        <div class="case-tabs" role="tablist" aria-label="Clients">
          ${CLIENT_WORK_DATA.map((c, i) => `
            <button type="button" class="case-tab" role="tab" id="case-tab-${c.id}" aria-controls="client-${c.id}" aria-selected="false" tabindex="-1" data-i="${i}">
              <span class="case-tab-name">${escapeHTML(c.title)}</span>
              <span class="case-tab-kind">${escapeHTML(c.kind)}</span>
            </button>`).join("")}
        </div>
      </div>
      <div class="case-files reveal">
        ${CLIENT_WORK_DATA.map((c, i) => this.fileHTML(c, i)).join("")}
      </div>`;

    this.tabs = [...this.root.querySelectorAll(".case-tab")];
    this.files = [...this.root.querySelectorAll(".case-file")];
    this.buildViewer();
    this.bind();

    // Hold the print back until the section is close, then load only the open file
    const start = this.indexFromHash();
    this.open(Math.max(start, 0), { quiet: true, load: start >= 0 });
    if (start >= 0) requestAnimationFrame(() => this.root.scrollIntoView({ behavior: "instant" }));
    else {
      const near = new IntersectionObserver(entries => {
        if (!entries.some(e => e.isIntersecting)) return;
        near.disconnect();
        this.load(this.current);
      }, { rootMargin: "800px 0px" });
      near.observe(this.root);
    }
  }

  fileHTML(c, i) {
    const total = CLIENT_WORK_DATA.length;
    const next = CLIENT_WORK_DATA[(i + 1) % total];
    return `
      <div class="case-file" role="tabpanel" id="client-${c.id}" aria-labelledby="case-tab-${c.id}">
        <div class="case-prints">
          <figure class="case-print">
            <button type="button" class="case-stage" data-zoom aria-label="Enlarge: ${escapeHTML(c.title)}, ${escapeHTML(c.shots[0][0])}">
              <img alt="${escapeHTML(c.title)}: ${escapeHTML(c.shots[0][0])}" />
              <span class="case-zoom" aria-hidden="true">enlarge</span>
            </button>
            <figcaption aria-live="polite">${escapeHTML(c.shots[0][0])}</figcaption>
          </figure>
          <div class="case-sheet" style="--n:${c.shots.length}" role="group" aria-label="Screens from ${escapeHTML(c.title)}">
            ${c.shots.map((s, n) => `
              <button type="button" class="case-thumb" data-shot="${n}" aria-pressed="${n === 0}" aria-label="${escapeHTML(s[0])}">
                <img alt="" width="88" height="66" data-src="${ClientFiles.src(c, n, "-t")}" />
              </button>`).join("")}
          </div>
        </div>
        <div class="case-notes">
          <h3>${escapeHTML(c.title)}</h3>
          <p class="case-kind">${escapeHTML(c.kind)}${c.place ? ` · ${escapeHTML(c.place)}` : ""}</p>
          ${c.part ? `<h4>my part</h4>
          <p>${escapeHTML(c.part)}</p>` : ""}
          <h4>the problem</h4>
          <p>${escapeHTML(c.problem)}</p>
          <h4>what we made</h4>
          <ul>${c.built.map(b => `<li>${escapeHTML(b)}</li>`).join("")}</ul>
        </div>
        <div class="case-foot">
          ${c.stack ? `<p class="case-stack"><span class="case-stack-label">built with</span>${c.stack.map(t => `<span class="washi">${escapeHTML(t)}</span>`).join("")}</p>` : ""}
          <a href="${CLIENT_SITE}/${c.page}" target="_blank" rel="noopener noreferrer" class="tape-btn btn-red">${escapeHTML(c.link || "full case study ↗")}</a>
          <button type="button" class="tape-btn btn-paper case-next" data-next>next: ${escapeHTML(next.title)} <span class="case-count">(${(i + 1) % total + 1} of ${total})</span></button>
        </div>
      </div>`;
  }

  indexFromHash() {
    return CLIENT_WORK_DATA.findIndex(c => location.hash === `#client-${c.id}`);
  }

  load(i) {
    this.files[i].querySelectorAll("img[data-src]").forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    });
    this.showShot(i, this.shot[i]);
  }

  // Swap a picture and its words together, once the new file is ready.
  // `apply` is skipped if another swap on the same image started meanwhile.
  async swap(img, src, apply) {
    const holder = img.parentElement;
    const token = (img.swapToken = (img.swapToken || 0) + 1);
    holder.classList.add("is-loading");
    const next = new Image();
    next.src = src;
    let ok = true;
    try { await next.decode(); } catch { ok = false; }
    if (img.swapToken !== token) return;
    holder.classList.remove("is-loading");
    holder.classList.toggle("is-missing", !ok);
    apply();
    if (ok) img.src = src;
    else img.removeAttribute("src");
  }

  open(i, { quiet = false, load = true, focus = false } = {}) {
    if (i === this.current) return;
    this.current = i;
    this.tabs.forEach((t, k) => {
      t.setAttribute("aria-selected", String(k === i));
      t.tabIndex = k === i ? 0 : -1;
    });
    this.files.forEach((f, k) => {
      f.classList.toggle("is-open", k === i);
      f.classList.toggle("is-dropping", k === i && !quiet);
    });
    if (load) this.load(i);

    const tab = this.tabs[i];
    if (focus) tab.focus({ preventScroll: true });

    // Keep the chosen tab in view on the sideways phone strip, without moving the page
    const strip = tab.parentElement;
    if (strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: quiet || this.calm() ? "instant" : "smooth" });
    }
    if (quiet) return;
    history.replaceState(null, "", `#client-${CLIENT_WORK_DATA[i].id}`);
    if (window.comicAudio) window.comicAudio.playWhoosh();
  }

  calm() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  showShot(i, n) {
    const c = CLIENT_WORK_DATA[i];
    const [caption, w, h, mount, crop] = c.shots[n];
    const file = this.files[i];
    const stage = file.querySelector(".case-stage");
    const img = stage.querySelector("img");
    this.shot[i] = n;
    file.querySelectorAll(".case-thumb").forEach((t, k) => t.setAttribute("aria-pressed", String(k === n)));

    this.swap(img, ClientFiles.src(c, n, "-m"), () => {
      stage.style.backgroundColor = mount;
      stage.setAttribute("aria-label", `Enlarge: ${c.title}, ${caption}`);
      img.width = w;
      img.height = h;
      img.style.objectFit = crop ? "cover" : "contain";
      img.style.objectPosition = crop || "50% 50%";
      img.alt = `${c.title}: ${caption}`;
      file.querySelector("figcaption").textContent = caption;
    });
  }

  bind() {
    const list = this.root.querySelector(".case-tabs");
    list.addEventListener("click", e => {
      const tab = e.target.closest(".case-tab");
      if (tab) this.open(Number(tab.dataset.i));
    });
    list.addEventListener("keydown", e => {
      const last = this.tabs.length - 1;
      const to = {
        ArrowDown: this.current === last ? 0 : this.current + 1,
        ArrowRight: this.current === last ? 0 : this.current + 1,
        ArrowUp: this.current === 0 ? last : this.current - 1,
        ArrowLeft: this.current === 0 ? last : this.current - 1,
        Home: 0,
        End: last
      }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      this.open(to, { focus: true });
    });

    this.root.querySelector(".case-files").addEventListener("click", e => {
      const thumb = e.target.closest(".case-thumb");
      if (thumb) {
        this.showShot(this.current, Number(thumb.dataset.shot));
        if (window.comicAudio) window.comicAudio.playClick();
      } else if (e.target.closest("[data-zoom]")) {
        if (!e.target.closest(".is-missing")) this.openViewer();
      } else if (e.target.closest("[data-next]")) {
        this.open((this.current + 1) % this.files.length, { focus: true });
        // On a phone the button sits below the fold of the next folder
        if (this.root.getBoundingClientRect().top < 0) this.root.scrollIntoView({ behavior: this.calm() ? "instant" : "smooth" });
      }
    });

    window.addEventListener("hashchange", () => {
      const i = this.indexFromHash();
      if (i < 0) return;
      this.open(i, { quiet: true });
      this.root.scrollIntoView();
    });
  }

  // --- Full-size viewer (native dialog: focus trap and Escape come with it) ---
  buildViewer() {
    const v = document.createElement("dialog");
    v.className = "case-viewer";
    v.setAttribute("aria-label", "Project screens");
    v.innerHTML = `
      <button type="button" class="modal-close" data-close aria-label="Close">✕</button>
      <div class="case-viewer-frame"><img alt="" /></div>
      <p class="case-viewer-caption" aria-live="polite"></p>
      <div class="case-viewer-bar">
        <button type="button" class="tape-btn btn-paper" data-step="-1">back</button>
        <button type="button" class="tape-btn btn-gold" data-zoom-in>zoom in</button>
        <button type="button" class="tape-btn btn-paper" data-step="1">next</button>
      </div>`;
    document.body.append(v);
    this.viewer = v;
    this.frame = v.querySelector(".case-viewer-frame");
    this.zoomBtn = v.querySelector("[data-zoom-in]");

    v.addEventListener("click", e => {
      const step = e.target.closest("[data-step]");
      if (step) this.stepViewer(Number(step.dataset.step));
      else if (e.target.closest("[data-zoom-in]") || e.target.closest("img")) this.zoom();
      else if (e.target === v || e.target === this.frame || e.target.closest("[data-close]")) v.close();
    });
    v.addEventListener("keydown", e => {
      if (this.zoomed()) return; // arrows pan a zoomed screen
      if (e.key === "ArrowRight") this.stepViewer(1);
      if (e.key === "ArrowLeft") this.stepViewer(-1);
    });

    // The viewer is one step in history, so the phone's Back button closes it
    v.addEventListener("close", () => {
      document.body.style.overflow = "";
      if (history.state && history.state.caseViewer) history.back();
    });
    window.addEventListener("popstate", () => {
      if (history.state && history.state.caseViewer) return;
      if (v.open) v.close();
      // Going back moves focus to the address's #target just after this event; return it to the print
      const back = this.returnFocus;
      this.returnFocus = null;
      if (back) setTimeout(() => back.focus({ preventScroll: true }), 60);
    });
    window.addEventListener("resize", () => { if (v.open) this.fitZoom(); });

    let startX = null;
    v.addEventListener("touchstart", e => {
      startX = e.touches.length === 1 && !this.zoomed() ? e.touches[0].clientX : null;
    }, { passive: true });
    v.addEventListener("touchend", e => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) this.stepViewer(dx < 0 ? 1 : -1);
    });
  }

  zoomed() {
    return this.frame.classList.contains("is-zoomed");
  }

  zoom(on = !this.zoomed()) {
    if (on && this.zoomBtn.hidden) return;
    this.frame.classList.toggle("is-zoomed", on);
    this.frame.tabIndex = on ? 0 : -1;
    this.zoomBtn.textContent = on ? "zoom out" : "zoom in";
    if (on) this.frame.scrollTo(0, 0);
  }

  // Offer zoom only where the file really holds more detail than the screen shows
  fitZoom() {
    if (this.zoomed()) return;
    const img = this.frame.querySelector("img");
    this.zoomBtn.hidden = !img.naturalWidth || img.naturalWidth < img.clientWidth * 1.25;
    this.frame.classList.toggle("can-zoom", !this.zoomBtn.hidden);
  }

  openViewer() {
    this.returnFocus = this.files[this.current].querySelector(".case-stage");
    history.pushState({ caseViewer: true }, "");
    document.body.style.overflow = "hidden";
    this.viewer.showModal();
    this.paintViewer();
    if (window.comicAudio) window.comicAudio.playWhoosh();
  }

  stepViewer(by) {
    const total = CLIENT_WORK_DATA[this.current].shots.length;
    this.showShot(this.current, (this.shot[this.current] + by + total) % total);
    this.paintViewer();
  }

  paintViewer() {
    const c = CLIENT_WORK_DATA[this.current];
    const n = this.shot[this.current];
    const total = c.shots.length;
    const [caption, w, h] = c.shots[n];
    const img = this.frame.querySelector("img");
    this.zoom(false);
    this.swap(img, ClientFiles.src(c, n), () => {
      img.width = w;
      img.height = h;
      img.alt = `${c.title}: ${caption}`;
      this.viewer.querySelector(".case-viewer-caption").textContent = `${caption} (${n + 1} of ${total})`;
    }).then(() => {
      this.fitZoom();
      [n + 1, n - 1].forEach(k => { new Image().src = ClientFiles.src(c, (k + total) % total); });
    });
  }
}
