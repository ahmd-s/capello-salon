/* ============================================================
   js/pages/contact.js  — #/contact (desked enquiry)
   ============================================================ */

const CONTACT_TOPICS = ["Salon appointment or service", "Academy & courses", "Keramelon / products", "Business / partnership", "Something else"];

function renderContact() {
  const branchOptions = [`<option value="">No preference</option>`,
    ...ALL_LOCATIONS.map(b => `<option value="${b.slug}">${(b.displayName || b.name)} — ${b.locality}</option>`)].join("");
  const routes = [
    { label: "Central lines", sub: "official website", tel: SITE.centralPhoneRaw, val: SITE.centralPhones.join(" · ") },
    { label: "Academy admissions", sub: "Gokulpeth campus", tel: ACADEMY.phone, val: ACADEMY.phoneDisplay },
    { label: "Trimurti Nagar", sub: "DINGG salon", tel: "919607793777", val: "+91 96077 93777" },
    { label: "Reserve — VR Nagpur", sub: "", tel: "917798888007", val: "+91 77988 88007" },
    { label: "Reserve — Wardhaman Nagar", sub: "", tel: "917420910660", val: "+91 74209 10660" },
    { label: "Reserve — Ram Nagar", sub: "new · Nov 2026", tel: "919607499777", val: "+91 96074 99777" },
    { label: "Besa salon", sub: "", tel: "919326876932", val: "+91 93268 76932" },
    { label: "Jaripatka salon", sub: "Ginger Square", tel: "919607016777", val: "+91 96070 16777" },
    { label: "Hudkeshwar salon", sub: "opened May 2026", tel: "919673824777", val: "+91 96738 24777" },
    { label: "Gadchiroli salon", sub: "opened Jul 2026", tel: "919371978777", val: "+91 93719 78777" },
    { label: "Careers & CVs", sub: "", tel: SITE.careersRaw, val: SITE.careers },
  ];
  return `
  <section class="route">
    <div class="page-head"><div class="shell">
      <p class="kicker eyebrow reveal">Contact</p>
      <h1 class="display-lg reveal" style="margin-top:18px;max-width:18ch">Talk to the right desk.</h1>
      <p class="lead reveal" style="margin-top:16px">Salon guests, students, product questions and business notes all land on different desks here. Pick a topic — or skip the form and call.</p>
    </div></div>

    <div class="section-tight"><div class="shell bk-cols">
      <div class="card card-pad reveal">
        <h2 class="display-sm">Send an enquiry</h2>
        <p class="xsmall" style="margin-top:6px">Your details go to the Capello desk you choose — nothing is sold, nothing is shared.</p>
        <div class="field" style="margin-top:18px"><label>What's this about?</label>
          <div class="pill-group" id="c-topic">${CONTACT_TOPICS.map((t, i) => `<button data-v="${t}" data-active="${i === 0}">${t}</button>`).join("")}</div>
        </div>
        <div class="form-grid">
          <div class="field"><label for="c-name">Name *</label><input id="c-name" autocomplete="name"></div>
          <div class="field"><label for="c-phone">Phone *</label><input id="c-phone" type="tel" inputmode="tel" autocomplete="tel"></div>
          <div class="field"><label for="c-email">Email (optional)</label><input id="c-email" type="email" autocomplete="email"></div>
          <div class="field"><label for="c-branch">Preferred branch</label><select id="c-branch">${branchOptions}</select></div>
        </div>
        <div class="field"><label for="c-msg">Message *</label><textarea id="c-msg" rows="4"></textarea></div>
        <button class="btn" onclick="sendContact()">Send enquiry ${icon("arrowRight", 13)}</button>
        <p class="xsmall" style="margin-top:12px">Submitting opens WhatsApp with your message pre-filled, straight to Capello's official line.</p>
      </div>

      <div style="display:grid;gap:20px">
        <div class="card card-pad reveal">
          <p class="kicker eyebrow" style="font-size:.625rem">Fastest routes — Dec 2026</p>
          <table style="width:100%;border-collapse:collapse;margin-top:14px">
            ${routes.map(r => `<tr style="border-bottom:1px dashed var(--line-dark)">
              <td style="padding:11px 0;color:rgba(244,241,236,.75);font-size:.88rem">${r.label}${r.sub ? `<br><span class="xsmall" style="font-size:.7rem">${r.sub}</span>` : ""}</td>
              <td style="padding:11px 0;text-align:right"><a href="tel:${r.tel}" style="color:var(--red-hot);font-size:.88rem;white-space:nowrap">${r.val}</a></td>
            </tr>`).join("")}
          </table>
          <p class="xsmall" style="margin-top:14px">${icon("mail", 12)} ${SITE.email} · ${SITE.city} — as published on capellosalonacademy.com</p>
        </div>
        <div class="card card-pad reveal">
          <p class="kicker eyebrow" style="font-size:.625rem">Follow the work</p>
          <div style="margin-top:14px;display:grid;gap:12px">
            <a class="ic-value" style="display:flex;align-items:center;gap:12px" href="${SITE.instagram}" target="_blank" rel="noopener noreferrer">${icon("instagram", 16)} <span><b>@capellosalonsindia</b><br><span class="xsmall">23K follow the work · 1,440 posts</span></span></a>
            <a class="ic-value" style="display:flex;align-items:center;gap:12px" href="https://www.instagram.com/capello.academy/" target="_blank" rel="noopener noreferrer">${icon("instagram", 16)} <span><b>@capello.academy</b><br><span class="xsmall">the academy's floor, daily</span></span></a>
            <a class="ic-value" style="display:flex;align-items:center;gap:12px" href="https://www.instagram.com/keramelon.care/" target="_blank" rel="noopener noreferrer">${icon("instagram", 16)} <span><b>@keramelon.care</b><br><span class="xsmall">the product line</span></span></a>
            <a class="ic-value" style="display:flex;align-items:center;gap:12px" href="${SITE.facebook}" target="_blank" rel="noopener noreferrer">${icon("facebook", 16)} <span><b>CapelloSalons</b><br><span class="xsmall">on Facebook — launch posts &amp; hiring</span></span></a>
          </div>
          <p class="xsmall" style="margin-top:16px">Prefer a visit? Every address, map link and verified hour is on the <a class="u-sweep" style="color:var(--red-hot)" href="#/salons">salons page</a>.</p>
        </div>
      </div>
    </div></div>
  </section>`;
}

function bindContact() {
  document.querySelectorAll("#c-topic button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll("#c-topic button").forEach(x => x.removeAttribute("data-active"));
    b.dataset.active = "true";
  }));
}

function sendContact() {
  const name = document.getElementById("c-name").value.trim();
  const phone = document.getElementById("c-phone").value.trim();
  const email = document.getElementById("c-email").value.trim();
  const msg = document.getElementById("c-msg").value.trim();
  const branchSlug = document.getElementById("c-branch").value;
  if (!name || !phone || !msg) return toast("Fill name, phone and message");
  const topic = document.querySelector("#c-topic button[data-active='true']").dataset.v;
  const branch = branchSlug ? ALL_LOCATIONS.find(b => b.slug === branchSlug).name : "No preference";
  const desk = DESKS[topic] || SITE.centralPhoneRaw;
  const text = `Hello Capello — enquiry via the website.%0A%0A❓ Topic: ${encodeURIComponent(topic)}%0A👤 ${encodeURIComponent(name)}%0A📞 ${encodeURIComponent(phone)}%0A${email ? "✉ " + encodeURIComponent(email) + "%0A" : ""}📍 Branch: ${encodeURIComponent(branch)}%0A💬 ${encodeURIComponent(msg)}`;
  window.open(`https://wa.me/${desk}?text=${text.replace(/\n/g, "%0A")}`, "_blank");
  toast("Opening WhatsApp to the right desk");
}
