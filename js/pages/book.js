/* ============================================================
   js/pages/book.js — #/book (5-step booking journey)
   ============================================================ */

const BK_SVC_OPTIONS = ["Haircut & styling", "Colour", "Keratin / Botox / Smoothening", "Hair spa & scalp", "Facial / skin", "Waxing & threading", "Manicure / pedicure / nails", "Men's grooming", "Bridal & occasion makeup", "Keramelon wash ritual", "Combo ritual — Silver to Platinum", "Not sure yet — advise me"];

const bk = { salon: null, svc: null, when: null };

function bkOptionBranch(b) {
  const open = openNow(b);
  const status = open === null
    ? `<span class="bk-status"><span class="closed-dot"></span> ${b.hours || "Hours on request"}</span>`
    : open
      ? `<span class="bk-status"><span class="open-dot"></span> Open now</span>`
      : `<span class="bk-status"><span class="closed-dot"></span> Closed · opens tomorrow</span>`;
  const rate = b.rating ? `<small>${b.rating} (${b.reviewCount ? b.reviewCount.toLocaleString("en-IN") : ""}${b.ratingAsOf ? " · " + b.ratingAsOf : ""})</small>` : "";
  return `<button class="bk-opt" data-slug="${b.slug}">
    <b>${b.displayName || b.name}</b>
    <small>${b.locality}</small>
    ${rate}${status}
  </button>`;
}

function renderBook() {
  const salons = BRANCHES.map(bkOptionBranch).join("");
  const svcs = BK_SVC_OPTIONS.map(s => `<button class="bk-opt" data-svc="${s}"><b>${s}</b></button>`).join("");
  return `
  <section class="route">
    <div class="page-head"><div class="shell">
      <p class="kicker eyebrow reveal">Reserve your chair</p>
      <h1 class="display-lg reveal" style="margin-top:18px;max-width:16ch">Book your Capello.</h1>
      <p class="lead reveal" style="margin-top:16px">Any salon. Any service on the real menu. Hold your slot in under a minute — the branch confirms every appointment personally.</p>
      <div class="bk-steps reveal" id="bkSteps" style="margin-top:26px">
        <span data-step="1" data-active="true">01 · Salon</span>
        <span data-step="2">02 · Services</span>
        <span data-step="3">03 · Date &amp; time</span>
        <span data-step="4">04 · Details</span>
        <span data-step="5">05 · Confirm</span>
      </div>
    </div></div>

    <div class="section-tight"><div class="shell bk-cols">
      <div>
        <!-- step 1 -->
        <div class="bk-pane" data-pane="1">
          <p class="lead reveal" style="margin-bottom:18px">Every Capello books online below — mall flagships, neighbourhood salons and the three Reserve addresses. Pick the one that suits your day.</p>
          <input id="bkq" type="search" placeholder="Search — area, mall…" aria-label="Search salons" style="max-width:420px;margin-bottom:16px">
          <div class="bk-list" id="bkSalons">${salons}</div>
        </div>
        <!-- step 2 -->
        <div class="bk-pane" data-pane="2" hidden>
          <p class="lead" style="margin-bottom:18px">What are we doing today? Exact services and prices live on the <a class="u-sweep" style="color:var(--red-hot)" href="#/services">menu page</a> — your salon confirms the rest.</p>
          <div class="svc-pick" id="bkSvcs">${svcs}</div>
          <div class="hero-actions" style="margin-top:20px"><button class="btn btn-ghost" onclick="bkGo(1)">← Back to salons</button></div>
        </div>
        <!-- step 3 -->
        <div class="bk-pane" data-pane="3" hidden>
          <p class="lead" style="margin-bottom:18px">Hold a slot. Choose a day and a time window — the salon locks the exact slot when it confirms.</p>
          <div class="form-grid" style="max-width:560px">
            <div class="field"><label for="bk-date">Preferred date</label><input id="bk-date" type="date"></div>
            <div class="field"><label for="bk-time">Preferred time</label>
              <select id="bk-time">
                <option>10:00 – 12:00</option><option>12:00 – 14:00</option><option>14:00 – 16:00</option>
                <option>16:00 – 18:00</option><option>18:00 – 20:00</option><option>Whenever works</option>
              </select>
            </div>
          </div>
          <div class="hero-actions" style="margin-top:16px">
            <button class="btn btn-ghost" onclick="bkGo(2)">← Services</button>
            <button class="btn" onclick="bkGo(4)">Continue ${icon("arrowRight", 13)}</button>
          </div>
        </div>
        <!-- step 4 -->
        <div class="bk-pane" data-pane="4" hidden>
          <p class="lead" style="margin-bottom:18px">Almost done. Your request is assembled as a WhatsApp message to the salon — review, send, and it's confirmed personally.</p>
          <div class="form-grid" style="max-width:640px">
            <div class="field"><label for="bk-name">Name *</label><input id="bk-name" autocomplete="name"></div>
            <div class="field"><label for="bk-phone">Phone *</label><input id="bk-phone" type="tel" inputmode="tel" autocomplete="tel"></div>
          </div>
          <div class="field"><label for="bk-note">Notes (optional)</label><textarea id="bk-note" rows="3" placeholder="Stylist preference, occasion, anything the chair should know…"></textarea></div>
          <div class="hero-actions" style="margin-top:10px">
            <button class="btn btn-ghost" onclick="bkGo(3)">← When</button>
            <button class="btn" onclick="sendBooking()">Send booking request ${icon("arrowRight", 13)}</button>
          </div>
        </div>
      </div>

      <!-- summary -->
      <div class="bk-sum reveal">
        <p class="kicker eyebrow" style="font-size:.625rem">Your appointment</p>
        <table style="margin-top:14px">
          <tr><td>Salon</td><td id="sumSalon">Not chosen yet</td></tr>
          <tr><td>Services</td><td id="sumSvc">Nothing picked yet</td></tr>
          <tr><td>When</td><td id="sumWhen">Hold a slot next</td></tr>
          <tr><td>Guest</td><td id="sumWho">—</td></tr>
        </table>
        <p class="xsmall" style="margin-top:16px">Prefer to talk? The central line answers on ${SITE.centralPhones[0]}.</p>
      </div>
    </div></div>
  </section>`;
}

function bkGo(n) {
  document.querySelectorAll(".bk-pane").forEach(p => p.hidden = p.dataset.pane !== String(n));
  document.querySelectorAll("#bkSteps span").forEach(s => s.toggleAttribute("data-active", +s.dataset.step <= n));
  if (n >= 4) {
    const name = document.getElementById("bk-name");
    const phone = document.getElementById("bk-phone");
    document.getElementById("sumWho").textContent = (name && name.value) ? `${name.value} · ${phone.value}` : "—";
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function bkPickSalon(slug) {
  const b = BRANCHES.find(x => x.slug === slug);
  if (!b) return;
  bk.salon = b;
  document.getElementById("sumSalon").textContent = b.displayName || b.name;
  document.querySelectorAll("#bkSalons .bk-opt").forEach(o => o.toggleAttribute("data-active", o.dataset.slug === slug));
  bkGo(2);
}

function bkPickSvc(s) {
  bk.svc = s;
  document.getElementById("sumSvc").textContent = s;
  document.querySelectorAll("#bkSvcs .bk-opt").forEach(o => o.toggleAttribute("data-active", o.dataset.svc === s));
  setTimeout(() => bkGo(3), 160);
}

/* deep links: #/book?service=<combo-id or craft-id> */
const BK_SVC_MAP = {
  hair: "Haircut & styling", colour: "Colour", treatments: "Keratin / Botox / Smoothening",
  spa: "Hair spa & scalp", skin: "Facial / skin", "hands-feet": "Manicure / pedicure / nails",
  grooming: "Men's grooming", bridal: "Bridal & occasion makeup",
};

function bkPickService(id) {
  const combo = typeof COMBOS !== "undefined" && COMBOS.find(c => c.id === id);
  const label = combo
    ? `Combo ritual — ${combo.name} (${priceFmt(combo.price)} · ${combo.duration})`
    : BK_SVC_MAP[id];
  if (!label) return;
  bk.svc = label;
  document.getElementById("sumSvc").textContent = label;
  if (BK_SVC_OPTIONS.includes(label)) {
    document.querySelectorAll("#bkSvcs .bk-opt").forEach(o => o.toggleAttribute("data-active", o.dataset.svc === label));
  }
}

function bkSyncWhen() {
  const d = document.getElementById("bk-date").value;
  const t = document.getElementById("bk-time").value;
  bk.when = `${d || "next available"} · ${t}`;
  document.getElementById("sumWhen").textContent = bk.when;
}

function bindBook() {
  document.querySelectorAll("#bkSalons .bk-opt").forEach(o => o.addEventListener("click", () => bkPickSalon(o.dataset.slug)));
  document.querySelectorAll("#bkSvcs .bk-opt").forEach(o => o.addEventListener("click", () => bkPickSvc(o.dataset.svc)));
  const q = document.getElementById("bkq");
  q.addEventListener("input", () => {
    const v = q.value.toLowerCase();
    document.querySelectorAll("#bkSalons .bk-opt").forEach(o => o.style.display = !v || o.textContent.toLowerCase().includes(v) ? "" : "none");
  });
  const d = document.getElementById("bk-date");
  d.min = new Date().toISOString().slice(0, 10);
  d.value = d.min;
  ["bk-date", "bk-time"].forEach(id => document.getElementById(id).addEventListener("change", bkSyncWhen));
  bkSyncWhen();
}

function sendBooking() {
  const name = document.getElementById("bk-name").value.trim();
  const phone = document.getElementById("bk-phone").value.trim();
  const note = document.getElementById("bk-note").value.trim();
  if (!bk.salon) return toast("Choose a salon first");
  if (!bk.svc) return toast("Pick a service, then continue");
  if (!name || !phone) return toast("Add your name and phone");
  bk.when = `${document.getElementById("bk-date").value || "next available"} · ${document.getElementById("bk-time").value}`;
  const wa = bk.salon.phone || SITE.centralPhoneRaw;
  const text = `Hello Capello! I'd like to book an appointment.%0A%0A👤 ${encodeURIComponent(name)} · 📞 ${encodeURIComponent(phone)}%0A📍 Salon: ${encodeURIComponent(bk.salon.displayName || bk.salon.name)}%0A💇 Service: ${encodeURIComponent(bk.svc)}%0A🗓 Preferred: ${encodeURIComponent(bk.when)}%0A${note ? "📝 " + encodeURIComponent(note) + "%0A" : ""}%0APlease confirm my slot. Thank you!`;
  window.open(`https://wa.me/${wa}?text=${text.replace(/\n/g, "%0A")}`, "_blank");
  bkGo(5);
  document.getElementById("sumWho").textContent = `${name} · ${phone}`;
  // step 5 confirmation pane
  const pane = document.querySelector(".bk-pane[data-pane='4']");
  pane.innerHTML = `<div class="card card-pad" style="max-width:560px">
    <span class="kicker eyebrow">05 · Confirm</span>
    <h2 class="display-sm" style="margin:12px 0 10px">Request sent, ${name.split(" ")[0]}.</h2>
    <p class="small">WhatsApp should be open with your request to <b>${bk.salon.displayName || bk.salon.name}</b>. Press send there — the branch confirms every appointment personally. If WhatsApp didn't open, call ${bk.salon.phoneDisplay || SITE.centralPhones[0]}.</p>
    <div class="hero-actions" style="margin-top:18px">
      <a class="btn btn-ghost" href="#/salons">Back to salons</a>
      <a class="btn" href="tel:${wa}">Call instead</a>
    </div>
  </div>`;
  toast("Booking request ready");
}
