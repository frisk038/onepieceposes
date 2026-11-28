// PLACEHOLDER — sera remplacé par characters.js
// Si characters.js n'est pas chargé, on utilise ces 3 persos de démo.
// Note : les deux noms de champ sont acceptés : "color" (characters.js) ou "accent" (legacy).
if (typeof CHARACTERS === 'undefined') {
  var CHARACTERS = [
    {
      name: "Monkey D. Luffy",
      crew: "Chapeau de Paille",
      color: "#e63946",
      pose: "Bras tendus en arrière, bouche grande ouverte, regard vers l'horizon : « Je serai le Roi des Pirates ! »"
    },
    {
      name: "Roronoa Zoro",
      crew: "Chapeau de Paille",
      color: "#2a9d8f",
      pose: "Trois sabres en bouche et dans les mains, bras croisés, yeux fermés, posture de méditation guerrière."
    },
    {
      name: "Nami",
      crew: "Chapeau de Paille",
      color: "#f39c12",
      pose: "Bâton météo pointé vers le ciel, sourire malicieux, main sur la hanche."
    }
  ];
}

// ─── État ────────────────────────────────────────────────
let persoActuel = null;
let timerInterval = null;
let timerDuration = 10; // secondes
let timerRestant = timerDuration;

// ─── Éléments DOM ───────────────────────────────────────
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
const timerBar     = document.getElementById('timerBar');
const compte       = document.getElementById('compte');
const cartePerso   = document.getElementById('cartePerso');
const accentMot    = document.querySelector('.accent-mot');

// ─── Helpers ─────────────────────────────────────────────
function setAccent(couleur) {
  document.documentElement.style.setProperty('--accent', couleur);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRestant = timerDuration;
  compte.textContent = timerRestant;
  timerBar.classList.remove('running');
  // reset la barre CSS (force reflow)
  void timerBar.offsetWidth;
  timerBar.style.setProperty('--duree', timerDuration + 's');
}

function startTimer() {
  resetTimer();
  // Lance l'animation CSS de la barre
  timerBar.style.transition = `transform ${timerDuration}s linear, background .6s ease`;
  requestAnimationFrame(() => {
    timerBar.classList.add('running');
  });

  timerInterval = setInterval(() => {
    timerRestant--;
    compte.textContent = timerRestant;
    if (timerRestant <= 0) {
      clearInterval(timerInterval);
      revelerPose();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerBar.style.transition = 'background .6s ease';
  timerBar.classList.remove('running');
}

// ─── Révéler la pose ─────────────────────────────────────
function revelerPose() {
  stopTimer();
  timerZone.hidden = true;
  btnReveler.hidden = true;
  poseTex.textContent = persoActuel.pose;
  poseZone.hidden = false;
}

// ─── Tirer un personnage ─────────────────────────────────
function tirerPersonnage() {
  if (!CHARACTERS || CHARACTERS.length === 0) return;

  // Choisir un perso différent du précédent si possible
  let candidats = CHARACTERS.filter(c => c !== persoActuel);
  if (candidats.length === 0) candidats = CHARACTERS;
  persoActuel = candidats[Math.floor(Math.random() * candidats.length)];

  // Mettre à jour l'accent (supporte "color" ou "accent")
  setAccent(persoActuel.color || persoActuel.accent || '#e8b84b');

  // Mettre à jour le contenu
  crewEl.textContent   = persoActuel.crew || '';
  nomPerso.textContent = persoActuel.name;
  poseTex.textContent  = '';
  poseZone.hidden      = true;
  timerZone.hidden     = false;
  btnReveler.hidden    = false;
}

// ─── Transition vers l'écran perso ───────────────────────
function afficherPerso() {
  tirerPersonnage();

  ecranAccueil.classList.add('fade-out');
  setTimeout(() => {
    ecranAccueil.hidden = true;
    ecranPerso.hidden   = false;
    ecranPerso.classList.add('fade-in');
    // On retire la classe après l'animation
    ecranPerso.addEventListener('animationend', () => {
      ecranPerso.classList.remove('fade-in');
    }, { once: true });
    startTimer();
  }, 300);
}

// ─── Rejouer ─────────────────────────────────────────────
function rejouer() {
  // Fade out
  ecranPerso.classList.add('fade-out');
  setTimeout(() => {
    tirerPersonnage();
    ecranPerso.classList.remove('fade-out');
    ecranPerso.classList.add('fade-in');
    ecranPerso.addEventListener('animationend', () => {
      ecranPerso.classList.remove('fade-in');
    }, { once: true });
    startTimer();
  }, 300);
}

// ─── Événements ──────────────────────────────────────────
btnTirer.addEventListener('click', afficherPerso);
btnReveler.addEventListener('click', revelerPose);
btnRejouer.addEventListener('click', rejouer);
