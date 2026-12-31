// ===== Instellingen =====
// De klok telt af naar het gemeentehuis (10:30) (Belgische zomertijd = +02:00)
const WEDDING_DATE = new Date("2027-06-12T10:30:00+02:00");

// ===== Mobiel menu =====
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
});
links.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menu openen");
  })
);

// ===== Aftelklok =====
const cd = {
  days: document.getElementById("cd-days"),
  hours: document.getElementById("cd-hours"),
  mins: document.getElementById("cd-mins"),
  secs: document.getElementById("cd-secs"),
};
function tick() {
  const diff = WEDDING_DATE - new Date();
  if (diff <= 0) {
    document.getElementById("countdown").innerHTML =
      '<p>Vandaag is het zover! 💍</p>';
    clearInterval(timer);
    return;
  }
  cd.days.textContent = Math.floor(diff / 86400000);
  cd.hours.textContent = Math.floor((diff / 3600000) % 24);
  cd.mins.textContent = Math.floor((diff / 60000) % 60);
  cd.secs.textContent = Math.floor((diff / 1000) % 60);
}
const timer = setInterval(tick, 1000);
tick();

// ===== RSVP: extra velden tonen bij "Ja" =====
const form = document.getElementById("rsvpForm");
const ifYes = document.getElementById("ifYes");
const aantal = document.getElementById("aantal");
const namenField = document.getElementById("namenField");

function updateFields() {
  const komt = form.querySelector('input[name="aanwezig"]:checked')?.value === "Ja";
  ifYes.classList.toggle("show", komt);
  namenField.style.display = aantal.value > 1 ? "block" : "none";
  document.getElementById("namen").required = komt && aantal.value > 1;
}
form.addEventListener("change", updateFields);
updateFields();

// ===== RSVP versturen naar Netlify Forms =====
const msg = document.getElementById("formMsg");
const submitBtn = document.getElementById("rsvpSubmit");

form.addEventListener("submit", async e => {
  e.preventDefault();
  submitBtn.disabled = true;
  msg.className = "form-msg";
  msg.textContent = "Even geduld…";

  const data = new FormData(form);
  // Velden die niet van toepassing zijn leegmaken
  if (data.get("aanwezig") !== "Ja") {
    data.set("aantal", "0");
    data.set("namen", "");
    data.set("dieet", "");
  }

  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(data).toString(),
    });
    if (!res.ok) throw new Error(res.status);

    const komt = data.get("aanwezig") === "Ja";
    form.innerHTML = `
      <div class="rsvp-done">
        <h3>${komt ? "Joepie!" : "Jammer!"}</h3>
        <p>${komt
          ? "Bedankt, " + escapeHtml(data.get("naam")) + "!<br>We kijken ernaar uit om met jou te vieren."
          : "Bedankt om het te laten weten, " + escapeHtml(data.get("naam")) + ".<br>We zullen je missen!"}</p>
      </div>`;
    document.getElementById("rsvp").scrollIntoView(); // het formulier wordt korter
  } catch (err) {
    msg.className = "form-msg err";
    msg.textContent = "Er ging iets mis bij het versturen. Probeer het opnieuw of laat het ons persoonlijk weten.";
    submitBtn.disabled = false;
  }
});

function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

// ===== Rekeningnummer kopiëren =====
document.getElementById("copyIban").addEventListener("click", async e => {
  const nr = document.getElementById("ibanNr").textContent.replace(/\s/g, "");
  try {
    await navigator.clipboard.writeText(nr);
    e.target.textContent = "Gekopieerd ✓";
  } catch {
    e.target.textContent = nr;
  }
  setTimeout(() => (e.target.textContent = "Kopieer"), 2000);
});
