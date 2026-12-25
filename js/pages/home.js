/* ============================================================
   js/pages/home.js — #/ route
   ============================================================ */

function renderHome() {
  const featured = ["eternity-mall", "trimurti-nagar", "vr-nagpur-reserve", "wardhaman-nagar-reserve"]
    .map(slug => branchCard(ALL_LOCATIONS.find(b => b.slug === slug))).join("");

  const crafts = SERVICES.map((s, i) => {
    const from = Math.min(...s.items.filter(x => x.price != null).map(x => x.price));
    return `<a class="card card-pad reveal" href="#/services" data-svc="${s.id}">
      <span class="num-badge">0${i + 1}</span>
      <h3 class="display-sm" style="margin:10px 0 6px">${s.title}</h3>
      <p class="small">${s.items.length}+ services on the menu</p>
    </a>`;
  }).join("");

  return `
  <section class="route">
    <div class="hero grain">
      <div class="hero-bg"><img class="img-grade" src="${IMG('hero-editorial')}" alt="Editorial beauty portrait — dark studio, deep red lips" fetchpriority="high"></div>
      <div class="hero-scrim-t"></div><div class="hero-scrim-r"></div>
      <div class="shell hero-in">
        <p class="eyebrow hero-shadow" style="color:rgba(244,241,236,.8)">Salons &amp; academy across Central India — since 2015</p>
        <h1 class="display-xl hero-title hero-shadow">Redefine <em style="font-style:italic;color:var(--red-hot)">your style.</em></h1>
        <p class="hero-lead">Twelve salons, three Reserve addresses, an academy and our own Keramelon care line. One name Nagpur has trusted with its hair for a decade.</p>
        <div class="hero-actions">
          <a class="btn" href="#/book">Book an appointment</a>
          <a class="btn btn-ghost" href="#/services">Explore services</a>
        </div>
      </div>
    </div>

    <div class="marquee" aria-hidden="true"><div class="marquee-track" id="mq">${MARQUEE_WORDS.map(w => `<span>${w}</span>`).join("")}</div></div>

    <!-- 01 house of capello -->
    <div class="section">
      <div class="shell">
        ${secHead("01", "The house of Capello", `Not just a salon.<br><em style="font-style:italic">A house of beauty.</em>`)}
        <div style="display:grid;grid-template-columns:1fr;gap:32px" class="home-split">
          <div class="reveal">
            <p class="lead">What began in 2015 at Eternity Mall is now a network — neighbourhood salons, two mall flagships, a premium Reserve format, a training academy and a product line of our own. The same obsession with craft, at every address.</p>
            <div class="stat-grid" style="margin-top:30px;max-width:760px">
              <div class="stat"><b>12</b><span>Salons<br>across Nagpur &amp; Gadchiroli</span></div>
              <div class="stat"><b>03</b><span>Reserve<br>the premium format</span></div>
              <div class="stat"><b>01</b><span>Academy<br>training since 2016</span></div>
              <div class="stat"><b>01</b><span>Keramelon<br>our in-house care line</span></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr;gap:20px" class="home-imgs">
            <figure class="reveal" style="margin:0">
              <img class="img-grade" loading="lazy" src="${IMG('branch-eternity')}" alt="Inside the Capello Eternity Mall flagship" style="aspect-ratio:16/10;object-fit:cover;width:100%">
              <figcaption class="xsmall" style="margin-top:8px">Inside Capello — Eternity Mall flagship</figcaption>
            </figure>
            <figure class="reveal" style="margin:0">
              <img class="img-grade" loading="lazy" src="${IMG('bridal-portrait')}" alt="Bridal and occasion work at Capello" style="aspect-ratio:16/10;object-fit:cover;width:100%">
              <figcaption class="xsmall" style="margin-top:8px">Bridal &amp; occasion — a Capello craft</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </div>

    <!-- 02 what we do -->
    <div class="section" style="background:var(--ink-2);border-block:1px solid var(--line-dark)">
      <div class="shell">
        ${secHead("02", "What we do", `Every craft,<br><em style="font-style:italic">under one roof.</em>`, `<a class="btn btn-line" href="#/services">Full menu &amp; prices ${icon("arrowRight", 13)}</a>`)}
        <div class="grid g4">${crafts}</div>
        <div class="reveal" style="margin-top:34px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;border-top:1px solid var(--line-dark);padding-top:22px">
          <p class="small">Cuts that grow out well, finishes that hold — built around your hair's natural fall.</p>
          <a class="u-sweep" style="color:var(--red-hot);font-size:.9rem;font-weight:600" href="#/services">From ₹200 · see the list</a>
        </div>
      </div>
    </div>

    <!-- 03 find your capello -->
    <div class="section">
      <div class="shell">
        ${secHead("03", "Find your Capello", `Wherever you are<br>in Nagpur, <em style="font-style:italic">there's one.</em>`, `<a class="btn btn-line" href="#/salons">All twelve branches</a>`)}
        <p class="lead reveal" style="margin-bottom:36px">From Variety Chowk to Hudkeshwar, VR Nagpur to Gadchiroli — twelve addresses, each with its own team and its own regulars. Verified hours, real ratings, honest booking links.</p>
        <div class="grid g2" style="row-gap:20px">${featured}</div>
        <p class="xsmall reveal" style="margin-top:16px">Ratings are public JustDial aggregates, shown with their review counts and the month they were noted.</p>
      </div>
    </div>

    <!-- 04 reserve -->
    <div class="section grain" style="background:var(--ink-2)">
      <div class="hero-bg" style="opacity:.16"><img class="img-grade" loading="lazy" src="${IMG('reserve-interior')}" alt="" aria-hidden="true"></div>
      <div class="shell" style="position:relative">
        ${secHead("04", "Capello Reserve", `The ritual,<br><em style="font-style:italic">unhurried.</em>`, `<a class="btn btn-line" href="#/reserve">Enter Reserve</a>`)}
        <p class="lead reveal" style="max-width:58ch">Reserve is Capello with the volume turned down and the craft turned up — premium suites at VR Nagpur, Wardhaman Nagar and Ram Nagar, longer appointments, and the kind of quiet that lets you disappear for an afternoon.</p>
        <p class="eyebrow reveal" style="margin-top:26px;color:var(--red-hot)">Three addresses</p>
        <p class="small reveal">VR Nagpur · Wardhaman Nagar · Ram Nagar</p>
      </div>
    </div>

    <!-- 05 academy -->
    <div class="section">
      <div class="shell">
        ${secHead("05", "Capello Academy · since 2016", `Where careers<br><em style="font-style:italic">get styled.</em>`, `<a class="btn btn-line" href="#/academy">Explore the academy</a>`)}
        <div class="home-split" style="display:grid;grid-template-columns:1fr;gap:32px;align-items:center">
          <div class="reveal">
            <p class="lead">Eighteen batches have trained at our Gokulpeth campus — hair, skin, makeup and nail, taught on real salon floors by working professionals. If beauty is your plan, start where salons are made.</p>
            <div class="stat-grid" style="margin-top:26px;max-width:640px">
              <div class="stat"><b>18<span class="stat-red">+</span></b><span>batches trained</span></div>
              <div class="stat"><b>4.6<span class="stat-red">★</span></b><span>JustDial rating</span></div>
              <div class="stat"><b>4</b><span>disciplines</span></div>
            </div>
          </div>
          <figure class="reveal" style="margin:0">
            <img class="img-grade" loading="lazy" src="${IMG('academy-team')}" alt="Capello academy students and trainers" style="aspect-ratio:16/10;object-fit:cover;width:100%">
            <figcaption class="xsmall" style="margin-top:8px">Floor time is the curriculum — Gokulpeth campus</figcaption>
          </figure>
        </div>
      </div>
    </div>

    <!-- 06 keramelon -->
    <div class="section" style="background:var(--ink-2);border-block:1px solid var(--line-dark)">
      <div class="shell">
        ${secHead("06", "Keramelon — our own line", `The wash that keeps<br><em style="font-style:italic">the work alive.</em>`, `<a class="btn btn-line" href="#/products">Discover Keramelon</a>`)}
        <p class="lead reveal" style="max-width:62ch">Keramelon is Capello's in-house professional haircare — sulphate-free, paraben-free and safe for coloured and keratin-treated hair. It backs every Keramelon wash service on our menu, and it goes home with you from any outlet or Amazon.</p>
        <figure class="reveal" style="margin:26px 0 0;max-width:880px">
          <img class="img-grade" loading="lazy" src="${IMG('product-dark')}" alt="Keramelon in-house haircare" style="aspect-ratio:16/10;object-fit:cover;width:100%">
        </figure>
      </div>
    </div>

    <!-- 07 combos -->
    <div class="section">
      <div class="shell">
        ${secHead("07", "Combo rituals", `Book the afternoon,<br><em style="font-style:italic">not the service.</em>`)}
        <div class="grid g4">
          ${COMBOS.map(c => `<div class="combo-card reveal">
            <span class="num-badge" style="text-transform:uppercase">${c.name}</span>
            <div class="cc-price">${priceFmt(c.price)}</div>
            <div class="cc-dur">${c.duration}</div>
            <p class="small" style="flex:1">${c.suited}</p>
            <a class="btn btn-ghost" style="justify-content:center;margin-top:14px" href="#/book">Book this</a>
          </div>`).join("")}
        </div>
        <p class="xsmall reveal" style="margin-top:16px">Four fixed rituals from the real Capello menu. Contents vary slightly by branch — your salon confirms everything before the timer starts.</p>
      </div>
    </div>

    <!-- CTA -->
    <div class="section grain" style="background:var(--ink-2);border-top:1px solid var(--line-dark)">
      <div class="shell" style="text-align:center;position:relative">
        <p class="kicker eyebrow reveal" style="justify-content:center">Ready when you are</p>
        <h2 class="display-lg reveal" style="margin:18px auto 30px;max-width:16ch">Chair's free.<br><em style="font-style:italic">Choose your Capello.</em></h2>
        <div class="hero-actions reveal" style="justify-content:center">
          <a class="btn" href="#/book">Book an appointment</a>
          <a class="btn btn-ghost" href="#/contact">Talk to us</a>
        </div>
        <p class="xsmall reveal" style="margin-top:20px">Central lines: ${SITE.centralPhones.join(" · ")} · ${SITE.email}</p>
      </div>
    </div>
  </section>`;
}

function bindHome() {
  const mq = document.getElementById("mq");
  if (mq) mq.innerHTML += mq.innerHTML;
}
