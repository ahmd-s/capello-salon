/* ============================================================
   js/pages/academy.js — #/academy
   ============================================================ */

function renderAcademy() {
  return `
  <section class="route">
    <div class="hero hero-page grain">
      <div class="hero-bg"><img class="img-grade" src="${IMG('academy-styling')}" alt="Students training at Capello Academy"></div>
      <div class="hero-scrim-t"></div><div class="hero-scrim-r"></div>
      <div class="shell hero-in" style="padding-top:150px">
        <p class="eyebrow text-red-hot hero-shadow">Capello Salon Academy · Gokulpeth, since 2016</p>
        <h1 class="display-lg hero-shadow" style="margin-top:16px;max-width:18ch">Learn on the floor where beauty works.</h1>
        <p class="hero-lead">Eighteen batches in, the academy still trains the way salons actually run — real clients, real timings, honest feedback. Hair · Skin · Makeup · Nail.</p>
      </div>
    </div>

    <div class="section-tight"><div class="shell">
      <div class="stat-grid c4 reveal">
        <div class="stat"><b>18+</b><span class="stat-label">Batches</span><span>welcomed at the academy</span></div>
        <div class="stat"><b>2016</b><span class="stat-label">Since</span><span>training from our Gokulpeth campus</span></div>
        <div class="stat"><b>4.6★</b><span class="stat-label">Rating</span><span>JustDial rating from 248 reviews</span></div>
        <div class="stat"><b>12</b><span class="stat-label">Salons</span><span>where skills become careers</span></div>
      </div>
    </div></div>

    <div class="section"><div class="shell">
      ${secHead("A·01", "The programmes", `Five tracks. <em style="font-style:italic">One standard.</em>`)}
      <p class="lead reveal" style="margin-bottom:30px">Fees, intake dates and certification details are shared personally at admission — we don't publish numbers we can't stand behind. Ask, and the academy team answers the same day.</p>
      <div class="reveal" style="max-width:860px">
        ${PROGRAMMES.map(p => `
        <details class="acc">
          <summary><span>${p.title}<br><span class="xsmall" style="letter-spacing:.16em;text-transform:uppercase;font-family:var(--font-sans)">${p.level} · ${p.focus}</span></span><span class="acc-level">${p.level}</span></summary>
          <div class="acc-body">${p.description}${p.verifiedNote ? `<p class="acc-note">${p.verifiedNote}</p>` : ""}</div>
        </details>`).join("")}
      </div>

      <!-- [FIX] Official course board — added from capellosalonacademy.com -->
      <div class="card card-pad reveal" style="margin-top:34px;max-width:860px">
        <span class="kicker eyebrow" style="font-size:.625rem">Official course board · capellosalonacademy.com</span>
        <p class="small" style="margin-top:12px">Alongside these five tracks, the academy's official board runs seven offline courses in Nagpur, with admissions open daily 10:00 am – 5:00 pm:</p>
        <div class="bc-tags" style="margin-top:14px">
          ${OFFICIAL_COURSES.map(c => `<span>${c}</span>`).join("")}
        </div>
        <p class="xsmall" style="margin-top:12px">The ARTH course is Capello's L'Oréal Professionnel affiliation — professional colour education certified by the brand whose ranges fill the backwash.</p>
      </div>
    </div></div>

    <div class="section" style="background:var(--ink-2);border-block:1px solid var(--line-dark)"><div class="shell">
      ${secHead("A·02", "Why train here", `A salon chain is <em style="font-style:italic">the best classroom.</em>`)}
      <div style="display:grid;grid-template-columns:1fr;gap:32px;align-items:center" class="home-split">
        <div class="grid g3" style="gap:16px">
          <div class="card card-pad reveal"><span class="num-badge">01</span><h3 class="display-sm" style="margin:8px 0 6px">Live floor time</h3><p class="small">You train inside a working network — twelve salons of real clients, real rush hours and real standards.</p></div>
          <div class="card card-pad reveal"><span class="num-badge">02</span><h3 class="display-sm" style="margin:8px 0 6px">Working artists, not just teachers</h3><p class="small">Instructors style, colour and paint for a living; the curriculum tracks what the chairs actually demand.</p></div>
          <div class="card card-pad reveal"><span class="num-badge">03</span><h3 class="display-sm" style="margin:8px 0 6px">A path, not just a certificate</h3><p class="small">Stand out on the floor and the network is hiring — Capello's growth is a careers pipeline.</p></div>
        </div>
        <figure class="reveal" style="margin:0">
          <img class="img-grade" loading="lazy" src="${IMG('academy-colour')}" alt="Colour training at the academy" style="aspect-ratio:16/10;object-fit:cover;width:100%">
          <figcaption class="xsmall" style="margin-top:8px">Floor time is the curriculum — every track trains on live salon work.</figcaption>
        </figure>
      </div>
    </div></div>

    <div class="section"><div class="shell bk-cols">
      <div>
        ${secHead("A·03", "Admissions", `Ask the academy <em style="font-style:italic">anything.</em>`)}
        <div class="info-grid reveal" style="max-width:640px">
          <div class="info-cell"><p class="ic-label">Campus</p><p class="ic-value">${ACADEMY.address}</p><p class="ic-sub">${ACADEMY.addressNote}</p></div>
          <div class="info-cell"><p class="ic-label">Academy line</p><a class="ic-value" href="tel:${ACADEMY.phone}">${ACADEMY.phoneDisplay}</a><p class="ic-sub">Central line, verified from @capello.academy</p></div>
          <div class="info-cell"><p class="ic-label">Admission desk</p><p class="ic-value">${ACADEMY.hours}</p></div>
          <div class="info-cell"><p class="ic-label">Working as a stylist already?</p><a class="ic-value" href="tel:${SITE.careersRaw}">Careers: ${SITE.careers}</a><p class="ic-sub">WhatsApp works</p></div>
        </div>
      </div>
      <div class="card card-pad reveal" style="position:sticky;top:100px">
        <h3 class="display-sm">Send an academy enquiry</h3>
        <p class="xsmall" style="margin-top:6px">Course fit, current batches, fees, certification — one form, straight to the academy team.</p>
        <div class="field" style="margin-top:16px"><label for="ac-name">Name *</label><input id="ac-name" autocomplete="name"></div>
        <div class="field"><label for="ac-phone">Phone *</label><input id="ac-phone" type="tel" inputmode="tel" autocomplete="tel"></div>
        <div class="field"><label for="ac-msg">Message *</label><textarea id="ac-msg" rows="3" placeholder="Which course are you looking at?"></textarea></div>
        <button class="btn" style="width:100%;justify-content:center" onclick="sendAcademy()">Send enquiry ${icon("arrowRight", 13)}</button>
        <p class="xsmall" style="margin-top:10px">Opens WhatsApp straight to the academy desk — nothing is sold, nothing is shared.</p>
      </div>
    </div></div>
  </section>`;
}

function sendAcademy() {
  const name = document.getElementById("ac-name").value.trim();
  const phone = document.getElementById("ac-phone").value.trim();
  const msg = document.getElementById("ac-msg").value.trim();
  if (!name || !phone || !msg) return toast("Add your name, phone and message");
  const text = `Hello Capello Academy!%0A%0A👤 ${encodeURIComponent(name)} · 📞 ${encodeURIComponent(phone)}%0A💬 ${encodeURIComponent(msg)}%0A%0ASent from the Capello website.`;
  window.open(`https://wa.me/${SITE.academyPhoneRaw}?text=${text.replace(/\n/g, "%0A")}`, "_blank");
  toast("Opening WhatsApp to the academy desk");
}
