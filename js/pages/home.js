/* ============================================================
   js/pages/home.js — #/ route
   Section order and layout mirror the original concept 1:1:
   hero → marquee → house (01) → crafts (02) → branches (03)
   → reserve (04) → academy (05) → keramelon (06) → combos (07)
   → ratings strip → final CTA
   ============================================================ */

function heroMask(text, delay) {
  return `<span class="line-mask" style="transition-delay:${delay}s"><span>${text}</span></span>`;
}

function homeStats() {
  const cells = [
    { n: "12", label: "Salons", note: "across Nagpur &amp; Gadchiroli", href: "#/salons" },
    { n: "03", label: "Reserve", note: "the premium format", href: "#/reserve" },
    { n: "01", label: "Academy", note: "training since 2016", href: "#/academy" },
    { n: "01", label: "Keramelon", note: "our in-house care line", href: "#/products" },
  ];
  return `<div class="stat-grid reveal" style="margin-top:40px">${cells.map(c => `
    <a class="stat" href="${c.href}">
      <b>${c.n}</b>
      <span class="stat-label">${c.label}</span>
      <span>${c.note}</span>
    </a>`).join("")}</div>`;
}

function renderHome() {
  /* 02 — crafts rows */
  const craftRows = SERVICES.map((s, i) => `
    <li><a class="craft-row${i === 0 ? " active" : ""}" href="#/services" data-craft="${s.id}">
      <span class="craft-idx">0${i + 1}</span>
      <span class="craft-name">${s.title}</span>
      <span class="craft-count">${s.items.length}+ services on the menu</span>
      <span class="craft-arrow">${icon("arrowUpRight", 18)}</span>
    </a></li>`).join("");

  const firstSvc = SERVICES[0];
  const firstPriced = firstSvc.items.find(x => x.price != null);

  /* 03 — branch rows on paper */
  const branchRows = BRANCHES.slice(0, 4).map((b, i) => {
    const nm = (b.displayName || b.name)
      .replace("Capello Salon — ", "").replace("Capello Salons & Spa — ", "")
      .replace("Capello Salons & Spa", "Eternity Mall (flagship)").replace("(Flagship)", "(flagship)");
    const rate = b.rating ? `<span class="brow-rate">${icon("star", 11)} ${b.rating}</span>` : "";
    return `<a class="brow reveal" href="#/salons/${b.slug}" style="transition-delay:${(i * .06).toFixed(2)}s">
      <span class="brow-idx">0${i + 1}</span>
      <span>
        <span class="brow-name">${nm}</span>
        <span class="brow-loc">${icon("pin", 12)} ${b.locality}${rate}</span>
      </span>
      <span class="brow-tag">${b.format === "reserve" ? "Reserve" : b.format === "academy" ? "Academy" : "Salon"}</span>
    </a>`;
  }).join("");

  /* 07 — combo cards */
  const comboCards = COMBOS.map((c, i) => `
    <div class="combo-card reveal" style="transition-delay:${(i * .07).toFixed(2)}s">
      <p class="cc-name">${c.name}</p>
      <p class="cc-price">${priceFmt(c.price)}</p>
      <p class="cc-dur">${c.duration}</p>
      <p class="cc-suited">${c.suited}</p>
      <a class="cc-link" href="#/book?service=${c.id}">Book this ${icon("arrowUpRight", 14)}</a>
    </div>`).join("");

  /* ratings strip */
  const rated = BRANCHES.filter(b => b.rating).sort((a, b) => b.rating - a.rating).slice(0, 5);
  const ratingLinks = rated.map(b => {
    const nm = (b.displayName || b.name)
      .replace("Capello Salon — ", "").replace("Capello Reserve — ", "")
      .replace("Capello Salons & Spa", "Eternity Mall");
    return `<a href="#/salons/${b.slug}">${icon("star", 13)}<span class="rl-score">${b.rating}</span><span class="rl-name">${nm} (${(b.reviewCount || 0).toLocaleString("en-IN")})</span></a>`;
  }).join("");

  return `
  <section class="route">
    <div class="hero grain">
      <div class="hero-bg"><img class="img-grade" src="${IMG('hero-editorial')}" alt="Editorial beauty portrait — dark studio, deep red lips" fetchpriority="high"></div>
      <div class="hero-scrim-t"></div><div class="hero-scrim-r"></div>
      <div class="shell hero-in">
        <p class="eyebrow hero-shadow" style="color:rgba(244,241,236,.8)">Salons &amp; academy across Central India — since 2015</p>
        <h1 class="display-xl hero-title hero-shadow">${heroMask("Redefine", .36)}${heroMask("your <em>style.</em>", .46)}</h1>
        <div class="hero-row">
          <p class="hero-lead reveal" style="transition-delay:.62s">Twelve salons, three Reserve addresses, an academy and our own Keramelon care line. One name Nagpur has trusted with its hair for a decade.</p>
          <div class="hero-actions reveal" style="transition-delay:.72s">
            <a class="btn-lg" href="#/book">Book an appointment<span class="btn-arrow">${icon("arrowRight", 15)}</span></a>
            <a class="btn-ghost u-sweep" href="#/services">Explore services</a>
          </div>
        </div>
      </div>
      <div class="scroll-line" aria-hidden="true"></div>
    </div>

    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        ${["hair", "skin", "nail", "makeup", "spa", "academy", "reserve", "keramelon"].map(x => `<span>${x}</span>`).join("")}
        ${["hair", "skin", "nail", "makeup", "spa", "academy", "reserve", "keramelon"].map(x => `<span>${x}</span>`).join("")}
      </div>
    </div>

    <section class="section" style="background:var(--ink)">
      <div class="shell">
        <div class="sec-head">
          <div class="sec-main reveal">
            <p class="sec-eyebrow eyebrow"><span class="idx">01</span>The house of Capello</p>
            <h2 class="display-xl">Not just a salon.<br>A house of beauty.</h2>
            <p class="sec-intro">What began in 2015 at Eternity Mall is now a network — neighbourhood salons, two mall flagships, a premium Reserve format, a training academy and a product line of our own. The same obsession with craft, at every address.</p>
          </div>
        </div>
        ${homeStats()}
        <div class="mosaic">
          <div class="reveal c7">
            <div style="aspect-ratio:3/4;overflow:hidden"><img class="img-grade" loading="lazy" src="${IMG('branch-eternity')}" alt="Inside the Capello Eternity Mall flagship" style="width:100%;height:100%;object-fit:cover"></div>
            <p style="margin-top:12px;font-size:12px;color:var(--muted)">Inside Capello — Eternity Mall flagship</p>
          </div>
          <div class="reveal mosaic-b c5">
            <div style="aspect-ratio:3/4;overflow:hidden"><img class="img-grade" loading="lazy" src="${IMG('bridal-portrait')}" alt="Bridal and occasion work at Capello" style="width:100%;height:100%;object-fit:cover"></div>
            <p style="margin-top:12px;font-size:12px;color:var(--muted)">Bridal &amp; occasion — a Capello craft</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background:var(--ink-2);border-block:1px solid var(--line-dark)">
      <div class="shell">
        <div class="sec-head">
          <div class="sec-main reveal">
            <p class="sec-eyebrow eyebrow"><span class="idx">02</span>What we do</p>
            <h2 class="display-xl">Every craft,<br>under one roof.</h2>
          </div>
          <div class="reveal" style="transition-delay:.15s"><a class="btn-ghost u-sweep" href="#/services" style="padding:0">Full menu &amp; prices →</a></div>
        </div>
        <div class="crafts-wrap" style="display:grid;gap:40px;margin-top:56px">
          <ul class="craft-list reveal" id="craftList">${craftRows}</ul>
          <div class="craft-preview">
            <div class="cp-sticky">
              <div class="cp-img"><img id="craftImg" src="${firstSvc.image}" alt="${firstSvc.title}"></div>
              <p class="cp-blurb" id="craftBlurb">${firstSvc.blurb}</p>
              <p class="cp-from" id="craftFrom">${firstPriced ? "From " + priceFmt(firstPriced.price) + " · " : ""}<a href="#/services">see the list</a></p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-paper">
      <div class="shell">
        <div class="split-12" style="display:grid;gap:48px;align-items:start">
          <div class="reveal c12">
            <p class="sec-eyebrow eyebrow"><span class="idx">03</span>Find your Capello</p>
            <h2 class="display-xl" style="margin-top:20px;color:var(--ink)">Wherever you are<br>in Nagpur, there&rsquo;s one.</h2>
            <p class="sec-intro" style="color:rgba(13,13,15,.7)">From Variety Chowk to Hudkeshwar, VR Nagpur to Gadchiroli — twelve addresses, each with its own team and its own regulars. Verified hours, real ratings, honest booking links.</p>
            <div style="margin-top:32px"><a class="btn-lg btn-ink" href="#/salons">All twelve branches<span class="btn-arrow">${icon("arrowRight", 15)}</span></a></div>
          </div>
          <div class="c12">
            <div class="rule-h" style="background:rgba(13,13,15,.25)" aria-hidden="true"></div>
            <div style="margin-top:8px">${branchRows}</div>
            <p style="margin-top:24px;font-size:12px;color:rgba(13,13,15,.5)">Ratings are public JustDial aggregates, shown with their review counts.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background:var(--ink)">
      <div class="shell">
        <div class="split-12" style="display:grid;gap:48px;align-items:center">
          <div class="reveal c12">
            <p class="sec-eyebrow eyebrow"><span class="idx">04</span>Capello Reserve</p>
            <h2 class="display-xl" style="margin-top:20px">The ritual,<br>unhurried.</h2>
            <p class="sec-intro">Reserve is Capello with the volume turned down and the craft turned up — premium suites at VR Nagpur, Wardhaman Nagar and Ram Nagar, longer appointments, and the kind of quiet that lets you disappear for an afternoon.</p>
            <div style="margin-top:32px"><a class="btn-line" href="#/reserve">Enter Reserve<span class="btn-arrow">${icon("arrowRight", 15)}</span></a></div>
          </div>
          <div class="reveal c6" style="position:relative">
            <div class="ar-reserve" style="overflow:hidden"><img class="img-grade" loading="lazy" src="${IMG('black-rose')}" alt="A black rose — the Reserve mood" style="width:100%;height:100%;object-fit:cover"></div>
            <div class="float-badge">
              <p class="eyebrow" style="font-size:.6875rem">Three addresses</p>
              <p class="fb-val">VR Nagpur · Wardhaman Nagar · Ram Nagar</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-paper">
      <div class="shell">
        <div class="split-12" style="display:grid;gap:48px;align-items:end">
          <div class="reveal c12">
            <div style="aspect-ratio:16/8;overflow:hidden"><img class="img-grade" loading="lazy" src="${IMG('academy-team')}" alt="A Capello event — red, white and black at the salon" style="width:100%;height:100%;object-fit:cover"></div>
          </div>
          <div class="reveal c12">
            <p class="sec-eyebrow eyebrow"><span class="idx">05</span>Capello Academy · since 2016</p>
            <h2 class="display-xl" style="margin-top:20px;color:var(--ink)">Where careers<br>get styled.</h2>
            <p class="sec-intro" style="color:rgba(13,13,15,.7)">Eighteen batches have trained at our Gokulpeth campus — hair, skin, makeup and nail, taught on real salon floors by working professionals. If beauty is your plan, start where salons are made.</p>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:32px">
              ${[["18+", "batches trained"], ["4.6★", "JustDial rating"], ["4", "disciplines"]].map(([k, v]) => `
                <div><p style="font-family:var(--font-display);font-size:30px;color:var(--red-deep)">${k}</p><p style="margin-top:4px;font-size:12px;color:rgba(13,13,15,.6)">${v}</p></div>`).join("")}
            </div>
            <div style="margin-top:32px"><a class="btn-lg btn-ink" href="#/academy" style="transition:background .3s">Explore the academy<span class="btn-arrow">${icon("arrowRight", 15)}</span></a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background:var(--ink-2);border-block:1px solid var(--line-dark)">
      <div class="shell">
        <div class="split-12" style="display:grid;gap:48px;align-items:center">
          <div class="reveal c12">
            <div style="aspect-ratio:5/4;overflow:hidden"><img class="img-grade" loading="lazy" src="${IMG('product-dark')}" alt="Keramelon professional care — dark still life" style="width:100%;height:100%;object-fit:cover"></div>
          </div>
          <div class="c12">
            <div class="reveal">
              <p class="sec-eyebrow eyebrow"><span class="idx">06</span>Keramelon — our own line</p>
              <h2 class="display-xl" style="margin-top:20px">The wash that keeps<br>the work alive.</h2>
              <p class="sec-intro">Keramelon is Capello's in-house professional haircare — sulphate-free, paraben-free and safe for coloured and keratin-treated hair. It backs every Keramelon wash service on our menu, and it goes home with you from any outlet or Amazon.</p>
            </div>
            <div style="margin-top:32px" class="reveal"><a class="btn-lg" href="#/products">Discover Keramelon<span class="btn-arrow">${icon("arrowRight", 15)}</span></a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background:var(--ink)">
      <div class="shell">
        <div class="sec-head">
          <div class="sec-main reveal">
            <p class="sec-eyebrow eyebrow"><span class="idx">07</span>Combo rituals</p>
            <h2 class="display-xl">Book the afternoon, not the service.</h2>
            <p class="sec-intro">Four fixed rituals from the real Capello menu. Contents vary slightly by branch — your salon confirms everything before the timer starts.</p>
          </div>
        </div>
        <div class="combo-grid">${comboCards}</div>
      </div>
    </section>

    <section style="background:var(--ink-2);border-block:1px solid var(--line-dark);padding:64px 0">
      <div class="shell">
        <div class="ratings-strip reveal">
          <p class="eyebrow">What guests say — public JustDial ratings, Dec 2026</p>
          <div class="ratings-list">${ratingLinks}</div>
        </div>
      </div>
    </section>

    <section style="background:var(--ink)" class="cta-final">
      <div class="shell" style="text-align:center;position:relative">
        <p class="eyebrow text-red reveal">Ready when you are</p>
        <h2 class="display-xl cta-title" style="margin-top:24px">${heroMask("Chair&rsquo;s free.", 0)}${heroMask("<em style='font-style:italic;color:var(--red)'>Choose your Capello.</em>", .1)}</h2>
        <div class="reveal" style="margin-top:48px;display:flex;flex-wrap:wrap;justify-content:center;gap:16px">
          <a class="btn-lg" style="padding:16px 32px" href="#/book">Book an appointment<span class="btn-arrow">${icon("arrowRight", 15)}</span></a>
          <a class="btn-ghost u-sweep" href="#/contact">Talk to us</a>
        </div>
      </div>
    </section>
  </section>`;
}

function bindHome() {
  /* crafts: hover switches the sticky preview */
  const list = document.getElementById("craftList");
  if (!list) return;
  const img = document.getElementById("craftImg");
  const blurb = document.getElementById("craftBlurb");
  const from = document.getElementById("craftFrom");
  const setActive = id => {
    const s = SERVICES.find(x => x.id === id);
    if (!s || !img) return;
    list.querySelectorAll(".craft-row").forEach(r => r.classList.toggle("active", r.dataset.craft === id));
    img.src = s.image; img.alt = s.title;
    blurb.textContent = s.blurb;
    const p = s.items.find(x => x.price != null);
    from.innerHTML = (p ? "From " + priceFmt(p.price) + " · " : "") + '<a href="#/services">see the list</a>';
  };
  list.querySelectorAll(".craft-row").forEach(r => {
    r.addEventListener("mouseenter", () => setActive(r.dataset.craft));
    r.addEventListener("focus", () => setActive(r.dataset.craft));
  });
}
