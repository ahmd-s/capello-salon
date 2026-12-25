/* ============================================================
   js/pages/services.js — #/services (8 craft tabs with the
   flagship menu) + #/reserve
   ============================================================ */

function renderServices() {
  const tabs = SERVICES.map((s, i) => `<button data-tab="${s.id}" data-active="${i === 0}">${s.title}</button>`).join("");
  const panels = SERVICES.map((s, i) => `
    <div class="svc-panel" data-panel="${s.id}" data-active="${i === 0}">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:18px;flex-wrap:wrap;margin-bottom:8px">
        <div>
          <span class="num-badge">0${i + 1} / 0${SERVICES.length}</span>
          <h2 class="display-md" style="margin-top:8px">${s.title}</h2>
          <p class="lead" style="margin-top:8px">${s.blurb}</p>
        </div>
        <img class="img-grade reveal" loading="lazy" src="${s.image}" alt="${s.title}" style="width:200px;aspect-ratio:4/3;object-fit:cover;border:1px solid var(--line-dark)">
      </div>
      <div class="price-list reveal">
        ${s.items.map(it => `<div class="price-row">
          <span class="pr-name">${it.name}</span>
          <span class="pr-price${it.price == null ? " free" : ""}">${priceFmt(it.price)}</span>
          ${it.note ? `<span class="pr-note">${it.note}</span>` : ""}
          ${it.duration ? `<span class="pr-dur">${it.duration}</span>` : ""}
        </div>`).join("")}
      </div>
    </div>`).join("");

  return `
  <section class="route">
    <div class="page-head"><div class="shell">
      <p class="kicker eyebrow reveal">The menu</p>
      <h1 class="display-lg reveal" style="margin-top:18px;max-width:20ch">Everything Capello does with beauty.</h1>
      <p class="lead reveal" style="margin-top:16px">Real services and prices from the Eternity Mall flagship menu, captured in October 2026 and re-checked in December 2026. Most branches run the same core list; a few treatments vary — your branch confirms the final bill before the work starts.</p>
    </div></div>
    <div class="section-tight" style="padding-top:10px"><div class="shell">
      <div class="svc-tabs" role="tablist" aria-label="Service categories">${tabs}</div>
      ${panels}
      <div class="honesty reveal" style="margin-top:44px;max-width:860px">
        ${icon("shield", 18)}
        <p><b>About these prices</b>The menu above is the flagship's published list. Prices can move with promotions, hair length/density and stylist seniority — branches confirm the final amount at booking. Nothing on this page is a discount claim.</p>
      </div>
      <div class="hero-actions reveal" style="margin-top:26px">
        <a class="btn" href="#/book">Book a service</a>
      </div>
    </div></div>
  </section>`;
}

function bindServices() {
  document.querySelectorAll(".svc-tabs button").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".svc-tabs button").forEach(x => x.removeAttribute("data-active"));
    btn.dataset.active = "true";
    document.querySelectorAll(".svc-panel").forEach(p => p.toggleAttribute("data-active", p.dataset.panel === btn.dataset.tab));
    const head = document.querySelector(".svc-tabs");
    if (head.getBoundingClientRect().top < 80) window.scrollTo({ top: window.scrollY - 10, behavior: "smooth" });
  }));
}

/* ---------- RESERVE ---------- */
function renderReserve() {
  const reserveBranches = BRANCHES.filter(b => b.format === "reserve");
  return `
  <section class="route">
    <div class="hero hero-page grain">
      <div class="hero-bg"><img class="img-grade" src="${IMG('reserve-interior')}" alt="Inside Capello Reserve"></div>
      <div class="hero-scrim-t"></div><div class="hero-scrim-r"></div>
      <div class="shell hero-in" style="padding-top:150px">
        <p class="eyebrow text-red-hot hero-shadow">Capello Reserve</p>
        <h1 class="display-lg hero-shadow" style="margin-top:16px;max-width:18ch">Keep something for yourself.</h1>
        <p class="hero-lead">Three addresses where the salon recedes and the ritual remains. No queues, no noise — just your stylist, your chair and an afternoon that belongs to you.</p>
        <div style="margin-top:22px">
          <span class="chip chip-plain">Reserve · VR Nagpur</span>
          <span class="chip chip-plain">Reserve · Wardhaman Nagar</span>
          <span class="chip chip-red">Reserve · Ram Nagar — new, Nov 2026</span>
          <span class="chip chip-plain">By appointment</span>
          <span class="chip chip-plain">Premium suites</span>
        </div>
      </div>
    </div>

    <div class="section"><div class="shell">
      ${secHead("R·01", "The difference", `Same craft. <em style="font-style:italic">Different pace.</em>`)}
      <p class="lead reveal" style="margin-bottom:36px">Reserve isn't a different company — it's Capello's premium expression. The standards are identical; the setting is the upgrade.</p>
      <div class="grid g3">
        <div class="card card-pad reveal"><span class="num-badge">The suites</span><h3 class="display-sm" style="margin:10px 0 8px">Private rooms</h3><p class="small">Private styling rooms and a calmer floor plan — conversations stay yours, music stays low.</p></div>
        <div class="card card-pad reveal"><span class="num-badge">The appointments</span><h3 class="display-sm" style="margin:10px 0 8px">Longer slots</h3><p class="small">Longer slots by design. Treatments run without the clock-watching; walk-ins are welcome when the day allows.</p></div>
        <div class="card card-pad reveal"><span class="num-badge">The menu</span><h3 class="display-sm" style="margin:10px 0 8px">Premium ranges first</h3><p class="small">The full Capello menu with the premium ranges front and centre — keratin, botox therapy, luxury facials, spa rituals.</p></div>
      </div>
    </div></div>

    <div class="section" style="background:var(--ink-2);border-block:1px solid var(--line-dark)"><div class="shell">
      ${secHead("R·02", "The three addresses", `Book a <em style="font-style:italic">Reserve afternoon.</em>`)}
      <div class="grid g3">
        ${reserveBranches.map(b => `
        <div class="card card-pad reveal">
          <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
            <h3 class="display-sm">Reserve · ${b.locality.split(",")[0]}</h3>
            ${b.established === 2026 ? `<span class="chip chip-red">New — Nov 2026</span>` : `<span class="chip chip-plain">Premium</span>`}
          </div>
          <p class="small" style="margin-top:12px">${b.address}</p>
          ${b.hours ? `<p class="xsmall" style="margin-top:8px">${icon("clock", 12)} ${b.hours} — ${b.hoursNote || ""}</p>` : ""}
          ${b.phoneDisplay ? `<a class="ic-value" href="tel:${b.phone}" style="display:inline-flex;align-items:center;gap:8px;margin-top:10px;color:var(--red-hot)">${icon("phone", 14)} ${b.phoneDisplay}</a>` : `<a class="ic-value" style="display:inline-flex;align-items:center;gap:8px;margin-top:10px;color:var(--red-hot)" href="#/contact">${icon("phone", 14)} Enquire below</a>`}
          <div class="bc-actions">
            <a class="btn" href="#/book?salon=${b.slug}">Book online</a>
            <a class="btn btn-ghost" href="#/salons/${b.slug}">Details</a>
          </div>
        </div>`).join("")}
      </div>
      <p class="xsmall reveal" style="margin-top:18px">Every Reserve appointment — booked online or on call — is confirmed personally by the salon before the slot is locked. Services and prices come straight from the real menu; nothing here is a placeholder.</p>
    </div></div>

    <div class="section"><div class="shell" style="max-width:860px">
      ${secHead("R·03", "Choose Reserve when", `The occasion is <em style="font-style:italic">the point.</em>`)}
      <div class="reveal">
        ${["It's your wedding season and the trial matters as much as the day.",
           "A keratin or botox ritual needs an afternoon, not a lunch break.",
           "You want the facial suite, not the mall rush.",
           "The guest you're bringing deserves a room, not a chair."]
          .map(t => `<p class="price-row" style="grid-template-columns:1fr"><span class="pr-name">${t}</span></p>`).join("")}
      </div>
      <div class="hero-actions reveal" style="margin-top:26px"><a class="btn" href="#/book">Reserve your chair</a></div>
    </div></div>
  </section>`;
}
