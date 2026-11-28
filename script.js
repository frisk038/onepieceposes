// Personnages fournis par characters.js (const CHARACTERS global).
// Fallback minimal si le fichier n'a pas été chargé — sans redéclarer CHARACTERS.
const PERSOS = (typeof CHARACTERS !== 'undefined' && CHARACTERS.length)
  ? CHARACTERS
  : [
      { name: "Monkey D. Luffy", crew: "Chapeau de Paille", color: "#e63946",
        pose: "Gear Second : genoux fléchis, buste penché, poing au sol" },
      { name: "Roronoa Zoro",    crew: "Chapeau de Paille", color: "#2a9d8f",
        pose: "Santoryu : sabre en bouche, un dans chaque main, en garde" },
      { name: "Nami",            crew: "Chapeau de Paille", color: "#f4a261",
        pose: "Thunderbolt Tempo : bras levé, Clima-Tact brandi vers le ciel" },
    ];

// ── État ────────────────────────────────────────────────────────────────
let persoActuel  = null;
let timerID      = null;
let timerRestant = 10;

// ── DOM ─────────────────────────────────────────────────────────────────
const ecranAccueil = document.getElementById('ecranAccueil');
const ecranPerso   = document.getElementById('ecranPerso');
const btnTirer     = document.getElementById('btnTirer');
const btnReveler   = document.getElementById('btnReveler');
const btnRejouer   = document.getElementById('btnRejouer');
const nomPerso     = document.getElementById('nomPerso');
const crewEl       = document.getElementById('crew');
const poseZone     = document.getElementById('poseZone');
const poseTex      = document.getElementById('poseTex');
const timerZone    = document.getElementById('timerZone');
const timerFill    = document.getElementById('timerFill');
const compte       = document.getElementById('compte');

// ── Helpers ─────────────────────────────────────────────────────────────
function setAccent(couleur) {
  document.documentElement.style.setProperty('--accent', couleur || '#e8b84b');
}

function tirerAuHasard() {
  const pool = PERSOS.length > 1
    ? PERSOS.filter(c => c !== persoActuel)
    : PERSOS;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ── Timer ────────────────────────────────────────────────────────────────
function stopTimer() {
  clearInterval(timerID);
  timerID = null;
}

function startTimer() {
  stopTimer();
  timerRestant = 10;
  compte.textContent = timerRestant;
  timerFill.style.transition = 'none';
  timerFill.style.width = '100%';

  // Lance la barre de progression après un frame pour que la transition CSS s'applique
  requestAnimationFrame(() => requestAnimationFrame(() => {
    timerFill.style.transition = 'width 10s linear';
    timerFill.style.width = '0%';
  }));

  timerID = setInterval(() => {
    timerRestant--;
    compte.textContent = timerRestant;
    if (timerRestant <= 0) {
      stopTimer();
      revelerPose();
    }
  }, 1000);
}

// ── Afficher un personnage ───────────────────────────────────────────────
function afficherPersonnage(perso) {
  persoActuel = perso;
  setAccent(perso.color);

  crewEl.textContent   = perso.crew  || '';
  nomPerso.textContent = perso.name;

  poseZone.hidden   = true;
  timerZone.hidden  = false;
  btnReveler.hidden = false;
  poseTex.textContent = '';
}

// ── Révéler la pose ──────────────────────────────────────────────────────
function revelerPose() {
  stopTimer();
  timerZone.hidden  = true;
  btnReveler.hidden = true;
  poseTex.textContent = persoActuel.pose;
  poseZone.hidden   = false;
}

// ── Transitions d'écran ──────────────────────────────────────────────────
function allerVersPerso() {
  const perso = tirerAuHasard();
  afficherPersonnage(perso);

  ecranAccueil.hidden = true;
  ecranPerso.hidden   = false;
  startTimer();
}

function rejouer() {
  const perso = tirerAuHasard();
  afficherPersonnage(perso);
  startTimer();
}

// ── Événements ───────────────────────────────────────────────────────────
btnTirer.addEventListener('click', allerVersPerso);
btnReveler.addEventListener('click', revelerPose);
btnRejouer.addEventListener('click', rejouer);
