/* ============================================================
   js/ui.js — shared components: icons, wordmark, header,
   footer, branch cards, section heads, helpers.
   ============================================================ */

const ICONS = {
  star: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>',
  pin: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
  phone: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  mail: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  arrowRight: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  arrowUpRight: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
  instagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
  facebook: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
  shield: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  menu: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
};
const icon = (n, size = 16) => ICONS[n].replace('<svg ', `<svg width="${size}" height="${size}" `);

function wordmark() {
  return `<a href="#/" class="wordmark" aria-label="Capello — home"><span class="wm-red">capello</span><span class="wm-bar" aria-hidden="true"></span><span class="wm-rest">salon</span></a>`;
}

const NAV = [
  { href: "#/salons", label: "Salons" },
  { href: "#/services", label: "Services" },
  { href: "#/reserve", label: "Reserve" },
  { href: "#/academy", label: "Academy" },
  { href: "#/products", label: "Keramelon" },
  { href: "#/about", label: "About" },
  { href: "#/contact", label: "Contact" },
];

function renderHeader(active) {
  return `<header class="site-header" id="siteHeader">
    <div class="shell header-in">
      ${wordmark()}
      <nav class="nav-links" aria-label="Primary">
        ${NAV.map(n => `<a href="${n.href}" data-active="${n.href === active}" class="u-sweep">${n.label}</a>`).join("")}
      </nav>
      <div class="header-actions">
        <a href="#/book" class="btn">Book a salon</a>
        <button class="burger" id="burger" aria-label="Open menu">${icon("menu", 22)}</button>
      </div>
    </div>
  </header>
  <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
    <button class="drawer-close" id="drawerClose" aria-label="Close menu">${icon("x", 22)}</button>
    <nav aria-label="Mobile">
      ${NAV.map((n, i) => `<a href="${n.href}" data-active="${n.href === active}" style="transition-delay:${(i * 0.06).toFixed(2)}s">${n.label}</a>`).join("")}
    </nav>
    <div class="drawer-foot">
      <a href="#/book" class="btn btn-block">Book an appointment</a>
      <a class="drawer-tel" href="tel:919607793777">${icon("phone", 14)} +91 96077 93777</a>
    </div>
  </div>`;
}

function renderFooter() {
  return `<footer class="site-footer">
    <div class="shell">
      <div class="footer-grid">
        <div class="fg-brand">
          ${wordmark()}
          <p class="fg-about">One of Central India's biggest chains of salons &amp; academy. Twelve addresses across Nagpur &amp; Gadchiroli — hair, skin, nail, makeup, spa, academy — plus Capello Reserve and the in-house Keramelon care line.</p>
          <div class="social-row">
            <a href="${SITE.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Capello on Instagram">${icon("instagram")}</a>
            <a href="${SITE.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Capello on Facebook">${icon("facebook")}</a>
            <a href="tel:${SITE.centralPhoneRaw}" aria-label="Call Capello">${icon("phone")}</a>
            <a href="mailto:${SITE.email}" aria-label="Email Capello">${icon("mail")}</a>
          </div>
        </div>
        <div class="fg-explore">
          <p class="eyebrow">Explore</p>
          <ul>${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul>
        </div>
        <div class="fg-branches">
          <p class="eyebrow">Branches</p>
          <p class="fg-line">${SITE.salonsNagpur} salons in Nagpur · 1 in Gadchiroli</p>
          <p class="fg-line"><a href="#/book" class="fg-red u-sweep">Book an appointment →</a></p>
          <p class="fg-line"><a href="#/salons" class="u-sweep">Find your nearest Capello →</a></p>
          <p class="fg-line" style="font-size:.8rem;color:var(--muted)">Academy: ${ACADEMY.locality}, Nagpur</p>
        </div>
        <div class="fg-business">
          <p class="eyebrow">Business</p>
          <ul>
            <li><a href="#/contact">Enquiries</a></li>
            <li><a href="tel:${SITE.careersRaw}">Careers: ${SITE.careers}</a></li>
            <li><a href="#/academy">Train at the academy</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} Capello Salons &amp; Spa. Redefine your style.</p>
        <p>Ratings referenced from public JustDial listings · Prices indicative, confirmed at booking · Updated Dec 2026</p>
      </div>
    </div>
  </footer>`;
}

/* ---------- shared fragments ---------- */

function ratingBadge(b, withSource = false) {
  if (!b.rating) return "";
  const src = b.ratingSource ? ` <span class="rc">(${b.reviewCount} · ${b.ratingSource})</span>` : ` <span class="rc">(${b.reviewCount ? b.reviewCount.toLocaleString("en-IN") : ""}${withSource && b.ratingAsOf ? " · " + b.ratingAsOf : ""})</span>`;
  return `<span class="bc-rate chip"><span style="color:var(--red);display:inline-flex">${icon("star", 11)}</span> ${b.rating}${src}</span>`;
}

function typeChip(b) {
  if (b.format === "reserve") return `<span class="bc-type chip chip-red">Reserve</span>`;
  if (b.format === "academy") return `<span class="bc-type chip">Academy</span>`;
  return `<span class="bc-type chip">Salon</span>`;
}

function mapsUrl(b) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.name} ${b.locality} ${b.city}`)}`;
}

function branchCard(b) {
  const rate = b.rating ? ratingBadge(b, true) : "";
  const cta = b.bookingKind === "dingg"
    ? `<a class="btn" href="${b.bookingUrl}" target="_blank" rel="noopener noreferrer">Book online ${icon("arrowUpRight", 13)}</a><a class="btn btn-soft" href="#/salons/${b.slug}">Details</a>`
    : `<a class="btn" href="#/book?salon=${b.slug}">Book</a><a class="btn btn-soft" href="#/salons/${b.slug}">Details</a>`;
  return `<li class="card branch-card reveal">
    <a href="#/salons/${b.slug}" class="bc-media" aria-label="Open ${b.displayName || b.name}">
      <img class="img-grade" loading="lazy" src="${b.image}" alt="${b.displayName || b.name}">
      ${typeChip(b)}${rate}
    </a>
    <div class="card-pad" style="flex:1;display:flex;flex-direction:column">
      <h3>${b.displayName || b.name}</h3>
      <p class="bc-loc">${icon("pin", 12)} ${b.locality}</p>
      ${b.note ? `<p class="bc-note">${b.note}</p>` : `<p class="bc-note" style="flex:1"></p>`}
      <div class="bc-tags">${b.features.map(f => `<span>${f}</span>`).join("")}</div>
      <div class="bc-actions">${cta}</div>
    </div>
  </li>`;
}

function secHead(num, kicker, title, actionHtml = "") {
  return `<div class="sec-head reveal">
    <div class="sec-main">
      <p class="sec-eyebrow eyebrow">${num ? `<span class="idx">${num}</span>` : ""}${kicker}</p>
      <h2 class="display-xl">${title}</h2>
    </div>
    ${actionHtml ? `<div>${actionHtml}</div>` : ""}
  </div>`;
}

function openNow(b) {
  // derive a simple open/closed hint from the hours string
  const m = b.hours && b.hours.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)\s*[–-]\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i);
  if (!m) return null;
  const to24 = (h, mm, ap) => { let x = +h % 12; if (ap.toLowerCase() === "pm") x += 12; return x * 60 + (mm ? +mm : 0); };
  const now = new Date();
  const cur = now.getHours() * 60 + now.getMinutes();
  return cur >= to24(m[1], m[2], m[3]) && cur < to24(m[4], m[5], m[6]);
}

function priceFmt(p) { return p == null ? "On ask" : "₹" + p.toLocaleString("en-IN"); }

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 2800);
}

function observeReveals(root) {
  const io = observeReveals._io || (observeReveals._io = new IntersectionObserver(
    es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    { threshold: .08 }
  ));
  (root || document).querySelectorAll(".reveal:not(.in), .line-mask:not(.in), .rule-h:not(.in)").forEach(el => io.observe(el));
}
