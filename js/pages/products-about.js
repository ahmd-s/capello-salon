/* ============================================================
   js/pages/products.js — #/products (Keramelon)
   js/pages/about.js  — #/about
   ============================================================ */

function renderProducts() {
  return `
  <section class="route">
    <div class="hero hero-page grain">
      <div class="hero-bg"><img class="img-grade" src="${IMG('product-shelf')}" alt="Keramelon product shelf"></div>
      <div class="hero-scrim-t"></div><div class="hero-scrim-r"></div>
      <div class="shell hero-in" style="padding-top:150px">
        <p class="eyebrow text-red-hot hero-shadow">Keramelon — the in-house line</p>
        <h1 class="display-lg hero-shadow" style="margin-top:16px;max-width:20ch">Built at the backwash. Proven on the floor.</h1>
        <p class="hero-lead">Keramelon is Capello Salons' own professional haircare — formulated for the services we perform every day and sold at our outlets and on Amazon.</p>
        <div style="margin-top:20px">
          <span class="kera-chip">Capello's official in-house salon brand</span>
          <span class="kera-chip">Sulphate-free · paraben-free</span>
          <span class="kera-chip">Colour &amp; keratin safe</span>
          <span class="kera-chip">Used in every Keramelon wash service</span>
        </div>
      </div>
    </div>

    <div class="section"><div class="shell">
      ${secHead("K·01", "The range", `Care that survives <em style="font-style:italic">the week.</em>`)}
      <p class="lead reveal" style="margin-bottom:36px">Every formula exists because a Capello stylist needed it on a Monday morning. This is product discovery, not a checkout — grab yours at any outlet or on Amazon India.</p>
      <div class="grid g3">
        ${KERAMELON.map(k => `
        <div class="card reveal">
          <img class="img-grade" loading="lazy" src="${k.image}" alt="${k.title}" style="aspect-ratio:4/3;object-fit:cover;width:100%">
          <div class="card-pad" style="flex:1;display:flex;flex-direction:column">
            <p class="eyebrow" style="color:var(--red-hot);font-size:.625rem">${k.tag}</p>
            <h3 class="display-sm" style="margin:10px 0 8px">${k.title}</h3>
            <p class="small" style="flex:1">${k.copy}</p>
            <p class="xsmall" style="margin-top:12px">${k.meta}</p>
            ${k.price ? `<p class="ic-value" style="color:var(--red-hot);margin-top:6px">${k.price}</p>` : ""}
          </div>
        </div>`).join("")}
      </div>
      <p class="xsmall reveal" style="margin-top:16px">Range visuals on this page are concept renders created for this brand experience — final packaging may differ. Product claims are limited to verified listings (Amazon, @keramelon.care).</p>
      <div class="hero-actions reveal" style="margin-top:22px">
        <a class="btn" href="https://www.amazon.in/s?k=Keramelon" target="_blank" rel="noopener noreferrer">Shop Keramelon on Amazon ${icon("arrowUpRight", 13)}</a>
        <a class="btn btn-ghost" href="#/salons">Or pick it up at any Capello</a>
      </div>
    </div></div>

    <div class="section" style="background:var(--ink-2);border-block:1px solid var(--line-dark)"><div class="shell">
      ${secHead("K·02", "Try it as a service first", `The Keramelon <em style="font-style:italic">ritual.</em>`)}
      <p class="lead reveal" style="margin-bottom:26px;max-width:60ch">Not sure which formula is yours? Book the wash instead. The Keramelon wash, the keratin and the botox therapy all use the line in-salon — your stylist shows you the difference before you buy the bottle.</p>
      <div class="price-list reveal" style="max-width:760px">
        <div class="price-row"><span class="pr-name">Keramelon Wash</span><span class="pr-price">₹300</span><span class="pr-dur">15–25 min</span></div>
        <div class="price-row"><span class="pr-name">Keratin — Keramelon</span><span class="pr-price">₹4,999</span><span class="pr-note">men's ₹1,999</span><span class="pr-dur">≈3h 20m</span></div>
        <div class="price-row"><span class="pr-name">Hair Botox — Keramelon</span><span class="pr-price">₹5,999</span><span class="pr-note">men's ₹1,999</span><span class="pr-dur">≈3h 20m</span></div>
      </div>
      <div class="hero-actions reveal" style="margin-top:26px"><a class="btn" href="#/book">Book the ritual at your branch</a></div>
    </div></div>

    <div class="section-tight"><div class="shell">
      <p class="eyebrow reveal" style="color:rgba(244,241,236,.45)">Also in our professional kits</p>
      <p class="reveal" style="margin-top:12px;color:rgba(244,241,236,.8)">L'Oréal Professionnel · Matrix · Cadiveu · Brillare · Skinora · Kanpeki · Pilgrim · Rica</p>
      <p class="xsmall reveal" style="margin-top:10px;max-width:70ch">Brand names shown as used across Capello service menus (keratin, colour, facials and waxing ranges). Trademarks belong to their owners; this page is a service menu reference, not an endorsement storefront.</p>
    </div></div>
  </section>`;
}

/* ---------- ABOUT ---------- */
function renderAbout() {
  return `
  <section class="route">
    <div class="page-head"><div class="shell">
      <p class="kicker eyebrow reveal">About Capello</p>
      <h1 class="display-lg reveal" style="margin-top:18px;max-width:18ch">Scale without losing the chair.</h1>
      <p class="lead reveal" style="margin-top:16px">Most salons that grow lose what made them good. Capello grew by moving the same three things to every new address: trained hands (our own academy), professional products (including our own), and a menu that treats a ₹200 haircut with the respect of a ₹5,000 ritual.</p>
    </div></div>

    <div class="section-tight"><div class="shell" style="max-width:880px">
      <div class="card card-pad reveal" style="text-align:center;padding:44px 28px">
        ${wordmark()}
        <p class="eyebrow" style="margin-top:14px;color:var(--muted);letter-spacing:.3em">hair | skin | nail | makeup | spa | academy</p>
        <p class="small" style="margin-top:14px;max-width:52ch;margin-left:auto;margin-right:auto">The wordmark says it plainly: hair, skin, nail, makeup, spa, academy — and "redefine your style", the tagline that has run under the logo since the beginning.</p>
      </div>
    </div></div>

    <div class="section"><div class="shell">
      ${secHead("01", "How it happened", `A decade, <em style="font-style:italic">in six moments.</em>`)}
      <p class="lead reveal" style="margin-bottom:36px;max-width:60ch">Only what public records and our own announcements support — no invented milestones, no borrowed prestige.</p>
      <div class="timeline">
        <div class="tl-item reveal"><time>2015</time><h4>First chair at Eternity Mall</h4><p>Capello opens at Casa 1, Eternity Mall, Variety Chowk — a unisex salon with the full menu and a simple promise: serious craft, no attitude.</p><p class="tl-src">Source: JustDial listing (est. 2015)</p></div>
        <div class="tl-item reveal"><time>2016</time><h4>The academy opens in Gokulpeth</h4><p>Demand for Capello-trained hands leads to a training campus of its own — the beginning of a pipeline that has since welcomed eighteen-plus batches.</p><p class="tl-src">Source: JustDial academy listing (est. 2016), official social posts</p></div>
        <div class="tl-item reveal"><time>2015 – 2024</time><h4>A network, not a chain store</h4><p>Neighbourhood salons and mall flagships open across Nagpur — Trimurti Nagar, Manish Nagar, Nandanvan, Empress Mall, Ginger Mall Jaripatka, Besa and more — each building its own regulars.</p><p class="tl-src">Source: public branch listings</p></div>
        <div class="tl-item reveal"><time>—</time><h4>Reserve: the premium format</h4><p>Capello Reserve opens at VR Nagpur and Wardhaman Nagar — private suites, longer appointments and the quieter side of the same craft.</p><p class="tl-src">Source: official Facebook &amp; Instagram posts</p></div>
        <div class="tl-item reveal"><time>—</time><h4>Keramelon: our own shelf</h4><p>The salon's most-requested rituals become a product line — sulphate-free, paraben-free care sold in-outlets and on Amazon India.</p><p class="tl-src">Source: @keramelon.care, Amazon.in listings</p></div>
        <div class="tl-item reveal" style="padding-bottom:10px"><time>2026</time><h4>Newest chairs, same standard</h4><p>Hudkeshwar opens in May, Capello crosses the city line to Gadchiroli in July — and in November the Reserve format moves into its new Ram Nagar home near Lokmanya Metro.</p><p class="tl-src">Source: official launch posts, May–Nov 2026</p></div>
      </div>
    </div></div>

    <div class="section" style="background:var(--ink-2);border-block:1px solid var(--line-dark)"><div class="shell">
      ${secHead("02", "Working with Capello", `Careers, partnerships, <em style="font-style:italic">the honest version.</em>`)}
      <p class="lead reveal" style="margin-bottom:36px">We're growing — across Nagpur and now Gadchiroli — and we hear from stylists, suppliers and business partners who want to grow with us.</p>
      <div class="grid g3">
        <div class="card card-pad reveal"><span class="num-badge">Join the floor</span><h3 class="display-sm" style="margin:8px 0 8px">Stylists &amp; therapists</h3><p class="small">Stylists, therapists, nail artists, front desk. Send your CV to ${SITE.careers} (WhatsApp works).</p><a class="ic-value" style="display:inline-flex;align-items:center;gap:8px;margin-top:12px;color:var(--red-hot)" href="tel:${SITE.careersRaw}">${icon("phone", 14)} Call careers</a></div>
        <div class="card card-pad reveal"><span class="num-badge">Train with us</span><h3 class="display-sm" style="margin:8px 0 8px">The academy route</h3><p class="small">Start at the Gokulpeth campus and graduate into the network.</p><a class="ic-value" style="display:inline-flex;align-items:center;gap:8px;margin-top:12px;color:var(--red-hot)" href="#/academy">See the academy ${icon("arrowRight", 13)}</a></div>
        <div class="card card-pad reveal"><span class="num-badge">Partner enquiries</span><h3 class="display-sm" style="margin:8px 0 8px">Vendors &amp; business</h3><p class="small">Vendors, collaborations and business proposals go through the contact desk. We reply to serious notes.</p><a class="ic-value" style="display:inline-flex;align-items:center;gap:8px;margin-top:12px;color:var(--red-hot)" href="#/contact">Write to us ${icon("arrowRight", 13)}</a></div>
      </div>
      <div class="honesty reveal" style="margin-top:26px;max-width:860px">
        ${icon("shield", 18)}
        <p><b>A note on franchises</b>Capello has not published a formal franchise program with public fees, territory terms or return figures. If that changes, it will live here. Until then, business proposals are welcomed through the contact desk — honestly, case by case.</p>
      </div>
    </div></div>

    <div class="section-tight"><div class="shell" style="max-width:880px">
      <figure class="reveal" style="margin:0">
        <img class="img-grade" loading="lazy" src="${IMG('branch-corridor')}" alt="A Capello branch corridor" style="aspect-ratio:16/10;object-fit:cover;width:100%">
      </figure>
    </div></div>
  </section>`;
}
