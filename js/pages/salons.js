/* ============================================================
   js/pages/salons.js — #/salons directory + #/salons/:slug detail
   ============================================================ */

function renderSalons() {
  return `
  <section class="route">
    <div class="page-head"><div class="shell">
      <p class="kicker eyebrow reveal">The Capello network</p>
      <h1 class="display-lg reveal" style="margin-top:18px;max-width:16ch">Find your Capello.</h1>
      <p class="lead reveal" style="margin-top:16px">Twelve salons and one academy, each verified against public listings. Ratings shown with review counts and the month they were noted; booking links only where they're official.</p>
    </div></div>
    <div class="section-tight"><div class="shell">
      <div class="reveal" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px">
        <input id="bq" type="search" placeholder="Search branches — area, mall, road…" aria-label="Search branches" style="flex:1;min-width:220px;max-width:520px">
        <div class="pill-group" id="bfilter">
          <button data-f="all" data-active="true">All</button>
          <button data-f="salon">Salons</button>
          <button data-f="reserve">Reserve</button>
        </div>
      </div>
      <p class="xsmall" id="bcount">${ALL_LOCATIONS.length} locations</p>
      <ul class="grid g3" id="branchGrid" style="margin-top:26px">
        ${ALL_LOCATIONS.map(branchCard).join("")}
      </ul>
      <div class="honesty reveal" style="margin-top:36px;max-width:820px">
        ${icon("shield", 18)}
        <p><b>Honesty note</b>Details re-checked in December 2026. The Shivaji Nagar (Cement Road) address has closed — JustDial marks the listing "Closed Down"; its premium format now lives at Capello Reserve — Ram Nagar. Ratings keep the month they were noted; if anything has changed, the branch team is the final word.</p>
      </div>
    </div></div>
  </section>`;
}

function bindSalons() {
  const grid = document.getElementById("branchGrid");
  const bq = document.getElementById("bq");
  const count = document.getElementById("bcount");
  const filter = () => {
    const q = (bq.value || "").toLowerCase();
    const f = document.querySelector("#bfilter button[data-active='true']").dataset.f;
    let n = 0;
    grid.querySelectorAll(".branch-card").forEach(li => {
      const slug = li.querySelector(".bc-media").getAttribute("href").split("/").pop();
      const b = ALL_LOCATIONS.find(x => x.slug === slug);
      const okQ = !q || (b.name + " " + b.locality + " " + b.address).toLowerCase().includes(q);
      const okF = f === "all" || (f === "reserve" ? b.format === "reserve" : b.format === "standard");
      li.style.display = okQ && okF ? "" : "none";
      if (okQ && okF) n++;
    });
    count.textContent = `${n} of ${ALL_LOCATIONS.length} locations`;
  };
  bq.addEventListener("input", filter);
  document.querySelectorAll("#bfilter button").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll("#bfilter button").forEach(x => x.removeAttribute("data-active"));
    btn.dataset.active = "true";
    filter();
  }));
}

/* ---------- branch detail ---------- */
function renderBranchDetail(slug) {
  const b = ALL_LOCATIONS.find(x => x.slug === slug);
  if (!b) return renderNotFound();
  const isAcademy = b.format === "academy";
  const others = BRANCHES.filter(x => x.slug !== slug).slice(0, 3);
  const open = openNow(b);

  const bookingBlock = isAcademy
    ? `<a class="btn" href="#/academy">Explore courses ${icon("arrowRight", 13)}</a><a class="btn btn-ghost" href="tel:${b.phone}">Call ${b.phoneDisplay}</a>`
    : b.bookingKind === "dingg"
      ? `<a class="btn" href="${b.bookingUrl}" target="_blank" rel="noopener noreferrer">Book online on DINGG ${icon("arrowUpRight", 13)}</a><a class="btn btn-ghost" href="tel:${b.phone}">Call to book</a>`
      : b.bookingKind === "call"
        ? `<a class="btn" href="tel:${b.phone}">Call to book</a><a class="btn btn-ghost" href="#/book?salon=${b.slug}">Book online</a>`
        : `<a class="btn" href="#/book?salon=${b.slug}">Book this salon online</a>${b.phone ? `<a class="btn btn-ghost" href="tel:${b.phone}">Call to book</a>` : `<a class="btn btn-ghost" href="#/contact">Send an enquiry</a>`}`;

  return `
  <section class="route">
    <div class="hero hero-page grain">
      <div class="hero-bg"><img class="img-grade" src="${b.image}" alt="${b.displayName || b.name}"></div>
      <div class="hero-scrim-t"></div><div class="hero-scrim-r"></div>
      <div class="shell hero-in" style="padding-top:150px">
        <p class="eyebrow text-red-hot hero-shadow">All salons &nbsp;·&nbsp; ${b.format === "reserve" ? "Capello Reserve" : isAcademy ? "Capello Academy" : "Capello salon"} ${b.established ? "&nbsp;·&nbsp; since " + b.established : ""}</p>
        <h1 class="display-lg hero-shadow" style="margin-top:16px">${b.displayName || b.name}</h1>
        <p class="hero-shadow" style="margin-top:10px;display:flex;align-items:center;gap:8px;color:rgba(244,241,236,.8)">${icon("pin", 14)} ${b.address}</p>
        ${b.rating ? `<p class="hero-shadow" style="margin-top:8px;display:inline-flex;align-items:center;gap:8px;color:var(--red-hot)">${icon("star", 13)} ${b.rating} · ${b.reviewCount.toLocaleString("en-IN")} ${b.ratingSource || "JustDial"} reviews${b.ratingAsOf ? " · " + b.ratingAsOf : ""}</p>` : ""}
        ${b.note ? `<p class="hero-lead" style="margin-top:14px">${b.note}</p>` : ""}
      </div>
    </div>

    <div class="section-tight"><div class="shell">
      <div class="info-grid reveal">
        <div class="info-cell"><p class="ic-label">Address</p><p class="ic-value">${b.address}</p>${b.addressNote ? `<p class="ic-sub">${b.addressNote}</p>` : ""}</div>
        <div class="info-cell"><p class="ic-label">Hours</p><p class="ic-value">${b.hours || "Hours on request"}</p>${b.hoursNote ? `<p class="ic-sub">${b.hoursNote}</p>` : ""}${open !== null ? `<p class="ic-sub" style="color:${open ? "#3fbf6a" : "var(--muted)"}">${open ? "● Open now" : "● Closed right now"}</p>` : ""}</div>
        <div class="info-cell"><p class="ic-label">Phone</p>${b.phoneDisplay ? `<a class="ic-value" href="tel:${b.phone}">${b.phoneDisplay}</a>${b.phoneNote ? `<p class="ic-sub">${b.phoneNote}</p>` : ""}` : `<p class="ic-value">No verified public line — enquire below</p>`}</div>
        <div class="info-cell"><p class="ic-label">Good to know</p><div class="bc-tags" style="margin-top:10px">${b.features.map(f => `<span>${f}</span>`).join("")}</div></div>
      </div>

      <div class="honesty reveal" style="margin-top:26px">
        ${icon("shield", 18)}
        <p><b>Honesty note</b>Details on this page come from public listings and official Capello posts, re-checked in December 2026. If anything has changed, the branch team on the phone (or our enquiry form) is the final word.</p>
      </div>
    </div></div>

    ${isAcademy ? "" : `
    <div class="section-tight" style="background:var(--ink-2);border-block:1px solid var(--line-dark)"><div class="shell">
      <p class="kicker eyebrow reveal">Book this salon</p>
      <h2 class="display-md reveal" style="margin:14px 0 24px">Choose your way in</h2>
      <div class="hero-actions reveal" style="margin-top:0">${bookingBlock}</div>
      <p class="small reveal" style="margin-top:18px">This branch also takes walk-ins — or <a class="u-sweep" style="color:var(--red-hot)" href="#/contact">send an enquiry</a> and we'll route it to the right team.</p>
      <div class="hero-actions reveal" style="margin-top:10px">
        <a class="btn btn-line" target="_blank" rel="noopener noreferrer" href="${mapsUrl(b)}">Directions ${icon("arrowUpRight", 13)}</a>
        <a class="btn btn-line" href="#/services">See menu</a>
      </div>
    </div></div>`}

    <div class="section-tight"><div class="shell">
      <p class="kicker eyebrow reveal">Other Capellos</p>
      <h2 class="display-md reveal" style="margin:14px 0 24px">${b.city === "Gadchiroli" ? "More Capello addresses" : "Other Capellos in " + b.city}</h2>
      <ul class="grid g3">${others.map(branchCard).join("")}</ul>
      <a class="u-sweep reveal" style="display:inline-block;margin-top:24px;color:var(--red-hot);font-size:.9rem;font-weight:600" href="#/salons">All locations →</a>
    </div></div>
  </section>`;
}

function renderNotFound() {
  return `<section class="route"><div class="page-head" style="min-height:60vh"><div class="shell">
    <p class="kicker eyebrow">Lost?</p>
    <h1 class="display-lg" style="margin-top:18px">This address doesn't exist.</h1>
    <p class="lead" style="margin-top:14px">The page you're after has moved or never was. The salon directory is the honest way back.</p>
    <div class="hero-actions"><a class="btn" href="#/salons">All salons</a><a class="btn btn-ghost" href="#/">Home</a></div>
  </div></div></section>`;
}
