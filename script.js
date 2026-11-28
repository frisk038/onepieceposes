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

// ── Helpers couleur ─────────────────────────────────────────────────────
// Les couleurs d'équipage vont de #ffdd00 à #1a0a00 : on calcule donc les
// deux dérivées du thème commun au lieu de les coder en dur.
//   --accent-ink  : texte posé SUR l'accent  → noir ou blanc selon la luminance
//   --accent-text : accent utilisé EN texte sur --bg → éclairci si trop sombre
const FOND = [0x0a, 0x0e, 0x1a]; // --bg de theme.css

function versRgb(hex) {
  const h = hex.replace('#', '');
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
}

// Luminance relative WCAG
function luminance([r, g, b]) {
  const lin = [r, g, b].map(v => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contraste(a, b) {
  const [cl, ds] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (cl + 0.05) / (ds + 0.05);
}

function enHex([r, g, b]) {
  return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
}

// Mélange progressif vers le blanc jusqu'à atteindre le ratio AA (4.5:1).
function lisibleSurFond(rgb) {
  let courant = rgb;
  for (let i = 0; i < 20 && contraste(courant, FOND) < 4.5; i++) {
    courant = courant.map(v => v + (255 - v) * 0.15);
  }
  return enHex(courant);
}

function setAccent(couleur) {
  const hex = couleur || '#f4a261';
  const rgb = versRgb(hex);
  const racine = document.documentElement.style;
  racine.setProperty('--accent', hex);
  racine.setProperty('--accent-ink', luminance(rgb) > 0.4 ? '#0a0e1a' : '#ffffff');
  racine.setProperty('--accent-text', lisibleSurFond(rgb));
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
