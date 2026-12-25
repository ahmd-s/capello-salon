/* ============================================================
   js/app.js — hash router, header behaviour, reveal, boot.
   Routes: #/ #/salons #/salons/:slug #/services #/reserve
           #/academy #/products #/about #/contact #/book
   ============================================================ */

const ROUTES = {
  "": { title: "Capello Salons & Spa — Redefine Your Style | Nagpur", render: renderHome, bind: bindHome, active: "#/" },
  "salons": { title: "Find Your Capello — All Locations | Capello Salons & Spa", render: renderSalons, bind: bindSalons, active: "#/salons" },
  "services": { title: "Services & Prices — The Real Menu | Capello Salons & Spa", render: renderServices, bind: bindServices, active: "#/services" },
  "reserve": { title: "Capello Reserve — The Premium Format | Capello Salons & Spa", render: renderReserve, bind: null, active: "#/reserve" },
  "academy": { title: "Capello Salon Academy — Gokulpeth, Since 2016 | Capello Salons & Spa", render: renderAcademy, bind: null, active: "#/academy" },
  "products": { title: "Keramelon — Our In-House Haircare | Capello Salons & Spa", render: renderProducts, bind: null, active: "#/products" },
  "about": { title: "About Capello — A Decade of Craft | Capello Salons & Spa", render: renderAbout, bind: null, active: "#/about" },
  "contact": { title: "Contact — Talk to the Right Desk | Capello Salons & Spa", render: renderContact, bind: bindContact, active: "#/contact" },
  "book": { title: "Book a Salon | Capello Salons & Spa", render: renderBook, bind: bindBook, active: "#/book" },
};

function currentRoute() {
  const hash = (location.hash || "#/").replace(/^#\//, "").split("?")[0];
  const parts = hash.split("/").filter(Boolean);
  if (parts[0] === "salons" && parts[1]) return { key: "salons", slug: parts[1] };
  return { key: parts[0] || "", slug: null };
}

function route() {
  const { key, slug } = currentRoute();
  const main = document.getElementById("app");
  const active = key === "salons" ? "#/salons" : (ROUTES[key] ? ROUTES[key].active : "#/");

  if (key === "salons" && slug) {
    const b = ALL_LOCATIONS.find(x => x.slug === slug);
    main.innerHTML = renderBranchDetail(slug);
    document.title = b ? "Capello Salons & Spa — " + (b.displayName || b.name) : "Not found — Capello Salons & Spa";
  } else {
    const r = ROUTES[key] || null;
    if (!r) {
      main.innerHTML = renderNotFound();
      document.title = "Not found — Capello Salons & Spa";
    } else {
      main.innerHTML = r.render();
      document.title = r.title;
      if (r.bind) r.bind();
    }
  }

  /* fade-up entrance on every navigation after the first paint */
  if (route._booted) {
    const el = main.firstElementChild;
    if (el) { el.classList.remove("route-enter"); void el.offsetWidth; el.classList.add("route-enter"); }
  }
  route._booted = true;

  // header active state
  document.querySelectorAll(".nav-links a, .mobile-drawer a").forEach(a => {
    const href = a.getAttribute("href");
    if (href && href.startsWith("#/")) a.dataset.active = href === active;
  });

  // deep link: #/book?salon=slug
  if (key === "book" && location.hash.includes("?salon=")) {
    const s = location.hash.split("?salon=")[1].split("&")[0];
    setTimeout(() => bkPickSalon(s), 60);
  }

  // deep link: #/book?service=<combo-id | craft-id>
  if (key === "book" && location.hash.includes("?service=")) {
    const sv = decodeURIComponent(location.hash.split("?service=")[1].split("&")[0]);
    setTimeout(() => bkPickService(sv), 60);
  }

  window.scrollTo({ top: 0, behavior: "instant" });
  document.getElementById("mobileDrawer").classList.remove("open");
  updateHeader();
  observeReveals(main);
}

function updateHeader() {
  document.getElementById("siteHeader").classList.toggle("scrolled", window.scrollY > 24);
}

window.addEventListener("hashchange", route);
window.addEventListener("scroll", updateHeader, { passive: true });

/* boot */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("headerMount").innerHTML = renderHeader("none");
  document.getElementById("footerMount").innerHTML = renderFooter();

  const drawer = document.getElementById("mobileDrawer");
  document.getElementById("burger").addEventListener("click", () => { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); });
  document.getElementById("drawerClose").addEventListener("click", () => { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); });
  drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => drawer.classList.remove("open")));

  route();
});
