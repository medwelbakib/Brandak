// CodePulse — compagnon d'équipe pour la Nuit de l'Info
// Données stockées localement (localStorage), aucune inscription.

const KEY = "codepulse:v1";
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);

// Membres de l'équipe : un badge Brandak exporté par membre (carte utilisateur détournée)
const TEAM = window.CODEPULSE_TEAM || [];

const defaults = () => ({
  onboarded: false,
  team: "CodePulse",
  challenges: [
    { id: uid(), title: "Sujet principal de la Nuit", tag: "Sujet", done: false },
    { id: uid(), title: "Défi Brandak : des designs pro dans l'appli", tag: "Défi", done: true },
  ],
  members: TEAM.map((m) => ({ id: m.id, name: m.name, role: m.role, badge: m.badge, energy: 80 })),
  reminders: [
    { id: uid(), title: "Rendu des défis", at: endOfNight().toISOString(), fired: false },
  ],
});

function load() {
  try { return { ...defaults(), ...JSON.parse(localStorage.getItem(KEY)) }; }
  catch { return defaults(); }
}
let state = load();
// Mode démo (?demo) : saute l'onboarding et remplit une équipe d'exemple, sans rien enregistrer
const DEMO = new URLSearchParams(location.search).has("demo");
if (DEMO) {
  state = { ...defaults(), onboarded: true };
  state.members = [
    { id: "a", name: "Aminata", role: "Front-end", energy: 85 },
    { id: "b", name: "Sidi", role: "Back-end", energy: 60 },
    { id: "c", name: "Mariem", role: "Design", energy: 75 },
  ];
  state.challenges.push({ id: "x", title: "Accessibilité : contraste et clavier", tag: "Défi", done: false });
  if (new URLSearchParams(location.search).has("fin")) state.challenges.forEach((c) => (c.done = true));
}
const save = () => { if (!DEMO) localStorage.setItem(KEY, JSON.stringify(state)); };

// ---------- Temps de la nuit : 16 h 30 → 8 h ----------
function endOfNight(now = new Date()) {
  const end = new Date(now);
  end.setHours(8, 0, 0, 0);
  if (now.getHours() >= 8) end.setDate(end.getDate() + 1);
  return end;
}
function startOfNight(now = new Date()) {
  const s = new Date(endOfNight(now));
  s.setDate(s.getDate() - 1);
  s.setHours(16, 30, 0, 0);
  return s;
}
const pad = (n) => String(n).padStart(2, "0");
function fmtLeft(ms) {
  ms = Math.max(0, ms);
  const h = Math.floor(ms / 3.6e6), m = Math.floor((ms % 3.6e6) / 6e4), s = Math.floor((ms % 6e4) / 1e3);
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}
function rel(iso) {
  const d = new Date(iso) - Date.now(), a = Math.abs(d);
  const txt = a < 6e4 ? "moins d'une minute" : a < 3.6e6 ? `${Math.round(a / 6e4)} min` : `${Math.floor(a / 3.6e6)} h ${pad(Math.round((a % 3.6e6) / 6e4))}`;
  return d >= 0 ? `Dans ${txt}` : `Il y a ${txt}`;
}

// ---------- Utilitaires d'affichage ----------
function empty({ img, title, text }) {
  const n = $("#t-empty").content.cloneNode(true);
  const im = $("img", n); im.src = img; im.alt = "";
  $("h3", n).textContent = title;
  $("p", n).textContent = text;
  const div = document.createElement("div"); div.append(n);
  return div.innerHTML;
}
function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg; document.body.append(t);
  setTimeout(() => t.remove(), 2600);
}
const pct = () => {
  const c = state.challenges; if (!c.length) return 0;
  return Math.round((c.filter((x) => x.done).length / c.length) * 100);
};
const avgEnergy = () => {
  const m = state.members; if (!m.length) return 0;
  return Math.round(m.reduce((a, x) => a + Number(x.energy), 0) / m.length);
};

// ---------- Vues ----------
const views = {
  "/": () => {
    const e = state.members.length ? avgEnergy() : 60;
    const mood = !state.members.length ? "Ajoutez votre équipe pour mesurer son pouls" : e >= 70 ? "L'équipe est en forme" : e >= 40 ? "Le rythme ralentit" : "Pause conseillée !";
    return `
      <p class="sub" style="margin:0 0 6px">Équipe <b>${esc(state.team)}</b></p>
      <div class="card countdown">
        <div class="cd-label">Avant le rendu de 8 h</div>
        <div class="cd-time" id="cd">--:--:--</div>
        <div class="cd-label" id="cd-sub">&nbsp;</div>
        <div class="cd-bar"><i id="cd-bar" style="width:0"></i></div>
      </div>

      <h3 class="section-title">Le pouls de l'équipe</h3>
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <b>${mood}</b><span class="mono grad" style="font-size:1.3rem">${state.members.length ? e + "%" : "—"}</span>
        </div>
        <svg class="ecg" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="g"><stop offset="0" stop-color="#22D3EE"/><stop offset="1" stop-color="#A855F7"/></linearGradient></defs>
          <path d="M0 30h60l10-${Math.round(e / 4)} 12 ${Math.round(e / 2)} 10-${Math.round(e / 3)} 8 ${Math.round(e / 12)}h60l10-${Math.round(e / 4)} 12 ${Math.round(e / 2)} 10-${Math.round(e / 3)} 8 ${Math.round(e / 12)}h100"/>
        </svg>
      </div>

      <div class="pulse-row">
        <a href="#/defis" class="card stat"><b class="grad">${pct()}%</b><span>défis validés</span></a>
        <a href="#/equipe" class="card stat"><b>${state.members.length}</b><span>coéquipiers</span></a>
        <a href="#/alertes" class="card stat"><b>${state.reminders.filter((r) => new Date(r.at) > Date.now()).length}</b><span>rappels</span></a>
      </div>

      <a href="#/certificat" class="card item mt" style="display:flex">
        <span class="chip v">Fin de nuit</span>
        <span class="grow"><span class="t">Certificat de survie</span><div class="m">Se débloque quand tous les défis sont validés</div></span>
        <span class="muted">›</span>
      </a>`;
  },

  "/defis": () => {
    const f = views.filter || "all";
    const q = (views.q || "").toLowerCase();
    const list = state.challenges
      .filter((c) => f === "all" || (f === "todo" ? !c.done : c.done))
      .filter((c) => c.title.toLowerCase().includes(q));
    const body = list.length
      ? `<div class="list">${list.map((c) => `
          <div class="card item ${c.done ? "done" : ""}">
            <button class="check" data-action="toggle" data-id="${c.id}" aria-label="${c.done ? "Rouvrir" : "Valider"} ${esc(c.title)}"></button>
            <div class="grow"><div class="t">${esc(c.title)}</div><div class="m">${c.done ? "Validé" : "En cours"}</div></div>
            <span class="chip ${c.tag === "Défi" ? "v" : ""}">${esc(c.tag)}</span>
            <button class="del" data-action="del-challenge" data-id="${c.id}" aria-label="Supprimer">×</button>
          </div>`).join("")}</div>`
      : empty(state.challenges.length
          ? { img: "/brandak/vide-recherche.webp", title: "Aucun défi trouvé", text: "Rien ne correspond à cette recherche. Essayez un autre mot ou un autre filtre." }
          : { img: "/brandak/onboarding-defis.webp", title: "Pas encore de défi", text: "Ajoutez le sujet principal et les défis que votre équipe relève cette nuit." });
    return `
      <h1 class="h1">Défis</h1>
      <div class="progress"><div class="cd-bar"><i style="width:${pct()}%"></i></div><b class="mono">${pct()}%</b></div>
      <form class="field mt" data-form="add-challenge">
        <input class="input" name="title" placeholder="Nouveau défi…" maxlength="80" required>
        <select class="input" name="tag"><option>Défi</option><option>Sujet</option></select>
        <button class="btn btn-primary" aria-label="Ajouter">+</button>
      </form>
      <input class="input mt" style="width:100%" type="search" data-input="search" placeholder="Rechercher un défi" value="${esc(views.q || "")}">
      <div class="filters">
        ${[["all", "Tous"], ["todo", "En cours"], ["done", "Validés"]].map(([k, l]) => `<button data-action="filter" data-f="${k}" class="${f === k ? "on" : ""}">${l}</button>`).join("")}
      </div>
      ${body}`;
  },

  "/equipe": () => {
    const body = state.members.length
      ? `<div class="list">${state.members.map((m) => `
          <div class="card member">
            <div class="avatar">${esc(m.name.trim()[0] || "?").toUpperCase()}</div>
            <div>
              <div class="t" style="font-weight:700">${esc(m.name)}</div>
              <div class="m muted" style="font-size:.8rem">${esc(m.role || "Coéquipier")} · énergie <b class="mono">${m.energy}%</b></div>
              <input class="energy" type="range" min="0" max="100" step="5" value="${m.energy}" data-input="energy" data-id="${m.id}" aria-label="Énergie de ${esc(m.name)}">
            </div>
            <div style="display:grid;gap:6px;justify-items:end">
              ${m.badge ? `<a class="badge-link" href="#/badge/${m.id}">Badge ›</a>` : ""}
              <button class="del" data-action="del-member" data-id="${m.id}" aria-label="Retirer ${esc(m.name)}">×</button>
            </div>
          </div>`).join("")}</div>`
      : empty({ img: "/brandak/onboarding-equipe.webp", title: "Votre équipe est vide", text: "Ajoutez vos coéquipiers pour suivre l'énergie de chacun pendant la nuit." });
    return `
      <h1 class="h1">Équipe</h1>
      <p class="sub">Glissez la barre pour indiquer votre énergie. Le pouls de l'équipe se met à jour.</p>
      <form class="field" data-form="add-member">
        <input class="input" name="name" placeholder="Prénom du coéquipier" maxlength="30" required>
        <button class="btn btn-primary" aria-label="Ajouter">+</button>
      </form>
      ${body}`;
  },

  "/badge": (id) => {
    const m = state.members.find((x) => x.id === id);
    if (!m || !m.badge) return views["404"]();
    return `
      <a href="#/equipe" class="muted">‹ Équipe</a>
      <h1 class="h1">Badge de ${esc(m.name)}</h1>
      <p class="sub">À montrer à l'entrée, ou à partager avant la nuit.</p>
      <div class="badge-wrap">
        <img src="${m.badge}" alt="Badge CodePulse de ${esc(m.name)}">
        <a class="btn btn-ghost" href="${m.badge}" download>Télécharger le badge</a>
      </div>`;
  },

  "/alertes": () => {
    const list = [...state.reminders].sort((a, b) => new Date(a.at) - new Date(b.at));
    const body = list.length
      ? `<div class="list">${list.map((r) => {
          const past = new Date(r.at) < Date.now();
          return `<div class="card item ${past ? "done" : ""}">
            <span class="chip ${past ? "" : "v"}">${new Date(r.at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>
            <div class="grow"><div class="t">${esc(r.title)}</div><div class="m">${rel(r.at)}</div></div>
            <button class="del" data-action="del-reminder" data-id="${r.id}" aria-label="Supprimer">×</button>
          </div>`;
        }).join("")}</div>`
      : empty({ img: "/brandak/onboarding-alertes.webp", title: "Aucun rappel", text: "Programmez la pause pizza, les points d'équipe ou le rendu final." });
    return `
      <h1 class="h1">Rappels</h1>
      <p class="sub">Une alerte s'affiche dans l'appli à l'heure choisie.</p>
      <form class="field" data-form="add-reminder">
        <input class="input" name="title" placeholder="Pause pizza, point d'équipe…" maxlength="50" required>
        <input class="input" name="time" type="time" required style="flex:0 0 120px">
        <button class="btn btn-primary" aria-label="Ajouter">+</button>
      </form>
      ${body}`;
  },

  "/certificat": () => {
    const ok = state.challenges.length && pct() === 100;
    return `
      <h1 class="h1">Certificat de survie</h1>
      ${ok
        ? `<p class="sub">Bravo, tous les défis sont validés. Vous avez survécu à la nuit !</p>
           <div class="card cert"><img src="/brandak/certificat.webp" alt="Certificat de survie à la Nuit de l'Info, équipe CodePulse"></div>
           <a class="btn btn-primary btn-block mt" href="/brandak/certificat.png" download>Télécharger le certificat</a>`
        : `<p class="sub">Encore <b>${state.challenges.filter((c) => !c.done).length}</b> défi(s) à valider pour débloquer votre certificat.</p>
           <div class="card cert" style="filter:blur(6px) grayscale(.6);opacity:.55;pointer-events:none"><img src="/brandak/certificat.webp" alt=""></div>
           <a class="btn btn-primary btn-block mt" href="#/defis">Voir les défis</a>`}`;
  },

  "/aide": () => `
    <h1 class="h1">Aide</h1>
    <p class="sub">CodePulse fonctionne sans compte : tout reste sur cet appareil.</p>
    <div class="faq">
      ${[
        ["Comment fonctionne le compte à rebours ?", "Il compte jusqu'à 8 h, l'heure du rendu de la Nuit de l'Info. La barre montre la part de la nuit déjà passée depuis 16 h 30."],
        ["Que veut dire le pouls de l'équipe ?", "C'est la moyenne de l'énergie que chaque coéquipier indique dans l'onglet Équipe. Sous 40 %, CodePulse conseille une pause."],
        ["Comment débloquer le certificat ?", "Validez tous les défis de la liste. Le certificat de survie apparaît alors, prêt à télécharger."],
        ["Mes données sont-elles partagées ?", "Non. Elles sont enregistrées dans votre navigateur uniquement."],
      ].map(([q, a]) => `<details class="card"><summary>${q}</summary><p>${a}</p></details>`).join("")}
    </div>
    <button class="btn btn-ghost btn-block mt" data-action="replay-onboarding">Revoir la présentation</button>
    <button class="btn btn-ghost btn-block mt" data-action="reset" style="color:var(--danger)">Effacer les données</button>
    <p class="muted mt" style="text-align:center;font-size:.78rem">Illustrations, icône, certificat et aperçu de partage créés avec <a href="https://www.brandak.app" target="_blank" rel="noopener" style="color:var(--cyan)">Brandak</a>.</p>`,

  "404": () => `
    <div class="notfound">
      <img src="/brandak/erreur-404.webp" alt="Erreur 404 : lien cassé">
      <h1 class="h1">Cette page s'est perdue dans la nuit</h1>
      <p class="sub">Le lien est peut-être cassé. Retournez au pouls de l'équipe.</p>
      <a class="btn btn-primary" href="#/">Retour à l'accueil</a>
    </div>`,
};

// ---------- Routeur ----------
function route() {
  const path = location.hash.replace(/^#/, "") || "/";
  const [, base, param] = path.match(/^(\/[^/]*)(?:\/(.+))?$/) || [];
  const view = views[base] && base !== "404" ? views[base] : views["404"];
  $("#view").innerHTML = view(param);
  document.querySelectorAll(".tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.tab === base));
  tick();
}

// ---------- Horloge ----------
function tick() {
  const now = new Date(), end = endOfNight(now), start = startOfNight(now);
  const cd = $("#cd");
  if (cd) {
    cd.textContent = fmtLeft(end - now);
    const p = Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100));
    $("#cd-bar").style.width = p + "%";
    $("#cd-sub").textContent = now < start ? "La nuit n'a pas encore commencé" : `${Math.round(p)} % de la nuit écoulée`;
  }
  // Rappels arrivés à échéance
  let changed = false;
  for (const r of state.reminders) {
    if (!r.fired && new Date(r.at) <= now) { r.fired = true; changed = true; toast(`⏰ ${r.title}`); }
  }
  if (changed) save();
}
setInterval(tick, 1000);

// ---------- Événements ----------
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]");
  if (!b) return;
  const { action, id } = b.dataset;
  if (action === "toggle") {
    const c = state.challenges.find((x) => x.id === id); c.done = !c.done;
    save(); route();
    if (pct() === 100) toast("Tous les défis sont validés : certificat débloqué !");
  }
  if (action === "del-challenge") { state.challenges = state.challenges.filter((x) => x.id !== id); save(); route(); }
  if (action === "del-member") { state.members = state.members.filter((x) => x.id !== id); save(); route(); }
  if (action === "del-reminder") { state.reminders = state.reminders.filter((x) => x.id !== id); save(); route(); }
  if (action === "filter") { views.filter = b.dataset.f; route(); }
  if (action === "next-slide") nextSlide();
  if (action === "finish-onboarding") finishOnboarding();
  if (action === "replay-onboarding") { state.onboarded = false; save(); start(); }
  if (action === "reset") { if (confirm("Effacer toutes les données de CodePulse ?")) { localStorage.removeItem(KEY); state = load(); start(); } }
});

document.addEventListener("submit", (e) => {
  const f = e.target.closest("[data-form]");
  if (!f) return;
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  if (f.dataset.form === "add-challenge") state.challenges.push({ id: uid(), title: d.title.trim(), tag: d.tag, done: false });
  if (f.dataset.form === "add-member") state.members.push({ id: uid(), name: d.name.trim(), role: "Coéquipier", energy: 80 });
  if (f.dataset.form === "add-reminder") {
    const [h, m] = d.time.split(":").map(Number);
    const at = new Date(); at.setHours(h, m, 0, 0);
    if (at < Date.now() - 6e4) at.setDate(at.getDate() + 1);
    state.reminders.push({ id: uid(), title: d.title.trim(), at: at.toISOString(), fired: false });
  }
  save(); route();
  const first = $("#view input"); first && first.focus();
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.input === "search") {
    views.q = t.value; route();
    const s = $('[data-input="search"]'); s.focus(); s.setSelectionRange(s.value.length, s.value.length);
  }
  if (t.dataset.input === "energy") {
    const m = state.members.find((x) => x.id === t.dataset.id); m.energy = Number(t.value); save();
    t.previousElementSibling.querySelector("b").textContent = m.energy + "%";
  }
});

// ---------- Onboarding ----------
let slide = 0;
function nextSlide() {
  const slides = document.querySelectorAll(".slide");
  if (slide >= slides.length - 1) return finishOnboarding();
  slide++;
  slides.forEach((s, i) => s.classList.toggle("is-active", i === slide));
  document.querySelectorAll(".dots i").forEach((d, i) => d.classList.toggle("on", i === slide));
  $('[data-action="next-slide"]').textContent = slide === slides.length - 1 ? "Commencer" : "Suivant";
}
function finishOnboarding() { state.onboarded = true; save(); start(); }

function start() {
  slide = 0;
  document.querySelectorAll(".slide").forEach((s, i) => s.classList.toggle("is-active", i === 0));
  document.querySelectorAll(".dots i").forEach((d, i) => d.classList.toggle("on", i === 0));
  $('[data-action="next-slide"]').textContent = "Suivant";
  $("#onboarding").hidden = state.onboarded;
  $("#app").hidden = !state.onboarded;
  if (state.onboarded) route();
}

window.addEventListener("hashchange", route);
start();
setTimeout(() => $("#splash")?.classList.add("out"), 900);
if (DEMO) $("#splash").remove();
