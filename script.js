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
let persoActuel = null;

// ── DOM ─────────────────────────────────────────────────────────────────
const ecranAccueil = document.getElementById('ecranAccueil');
const ecranPerso   = document.getElementById('ecranPerso');
const btnTirer     = document.getElementById('btnTirer');
const btnRejouer   = document.getElementById('btnRejouer');
const nomPerso     = document.getElementById('nomPerso');
const crewEl       = document.getElementById('crew');
const poseTex      = document.getElementById('poseTex');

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

// ── Afficher un personnage ───────────────────────────────────────────────
// L'animateur voit tout d'un coup : équipage, nom et pose.
function afficherPersonnage(perso) {
  persoActuel = perso;
  setAccent(perso.color);

  crewEl.textContent   = perso.crew || '';
  nomPerso.textContent = perso.name;
  poseTex.textContent  = perso.pose;
}

// ── Transitions d'écran ──────────────────────────────────────────────────
function allerVersPerso() {
  afficherPersonnage(tirerAuHasard());
  ecranAccueil.hidden = true;
  ecranPerso.hidden   = false;
}

function rejouer() {
  afficherPersonnage(tirerAuHasard());
}

// ── Événements ───────────────────────────────────────────────────────────
btnTirer.addEventListener('click', allerVersPerso);
btnRejouer.addEventListener('click', rejouer);
