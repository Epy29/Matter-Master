// =====================================================
// main.js
// The "engine" of the app: saved progress, language,
// screen switching, home menu, points, badges, sounds,
// the Learn screen and the Results screen.
// =====================================================


// -----------------------------------------------------
// SECTION: Saved progress
// Everything the pupil has done is kept in one object and
// saved in the browser (localStorage), so it is still there
// when the page is opened again.
// -----------------------------------------------------
var STORAGE_KEY = "matterMasterProgress";

function newProgress() {
  return {
    lang: "ms",       // "ms" or "en"
    sound: true,      // sound effects on/off
    points: 0,
    done: {},         // which steps are finished, e.g. { learn: true }
    results: {},      // quiz scores, e.g. { lo1: { score: 4, total: 5, pass: true } }
    badges: [],       // ids of badges earned
    watched: {}       // lab animations watched, e.g. { melting: true }
  };
}

function loadProgress() {
  var fresh = newProgress();
  var saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch (e) {
    saved = null;
  }
  if (saved) {
    for (var key in fresh) {
      if (saved[key] !== undefined) fresh[key] = saved[key];
    }
  }
  return fresh;
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    // Saving is not possible (e.g. private window). The app still works.
  }
}

var progress = loadProgress();


// -----------------------------------------------------
// SECTION: Language
// t("key")  -> word from lang.js in the current language.
// tr(object) -> picks .ms or .en from data like { ms: "...", en: "..." }.
// -----------------------------------------------------
function t(key) {
  var word = TEXT[progress.lang][key];
  return (word === undefined) ? key : word;
}

function tr(object) {
  return object[progress.lang];
}

// Fills every element that has data-t="key" or data-step="n"
function applyLanguage() {
  document.documentElement.lang = progress.lang;

  var textElements = document.querySelectorAll("[data-t]");
  for (var i = 0; i < textElements.length; i++) {
    textElements[i].textContent = t(textElements[i].getAttribute("data-t"));
  }

  var stepElements = document.querySelectorAll("[data-step]");
  for (var j = 0; j < stepElements.length; j++) {
    stepElements[j].textContent = t("stepWord") + " " + stepElements[j].getAttribute("data-step") + " / 7";
  }

  updateTopBar();
}

function toggleLanguage() {
  progress.lang = (progress.lang === "ms") ? "en" : "ms";
  saveProgress();
  applyLanguage();
  refreshScreen();
}


// -----------------------------------------------------
// SECTION: Screens
// SCREEN_ORDER is the learning path shown on the home menu.
// Other files add their screen to screenHandlers:
//   open    = runs when the screen is opened
//   refresh = runs when the language changes
// -----------------------------------------------------
var SCREEN_ORDER = ["learn", "lab", "lo1", "lo2", "lo3", "lo4", "results"];
var screenHandlers = {};
var currentScreen = "home";

function showScreen(name) {
  var screens = document.querySelectorAll(".screen");
  for (var i = 0; i < screens.length; i++) {
    screens[i].hidden = true;
  }
  document.getElementById("screen-" + name).hidden = false;
  currentScreen = name;

  if (screenHandlers[name] && screenHandlers[name].open) {
    screenHandlers[name].open();
  }
  window.scrollTo(0, 0);
}

function refreshScreen() {
  if (screenHandlers[currentScreen] && screenHandlers[currentScreen].refresh) {
    screenHandlers[currentScreen].refresh();
  }
}

// All steps are open: pupils can go to any step in any order.
// (To lock steps again, return progress.done[previous step] here.)
function isUnlocked(name) {
  return true;
}

function markDone(name) {
  progress.done[name] = true;
  saveProgress();
}


// -----------------------------------------------------
// SECTION: Top bar
// Shows points and the labels of the sound/language buttons.
// -----------------------------------------------------
function updateTopBar() {
  document.getElementById("points").textContent = "⭐ " + progress.points + " " + t("points");
  document.getElementById("btn-sound").textContent = progress.sound ? t("soundOn") : t("soundOff");
  document.getElementById("btn-lang").textContent = t("langSwitch");
}

function toggleSound() {
  progress.sound = !progress.sound;
  saveProgress();
  updateTopBar();
}


// -----------------------------------------------------
// SECTION: Home screen
// Builds one card per step. Finished steps show "Selesai" (done).
// -----------------------------------------------------
var MENU_ICONS = { learn: "🔬", lab: "🌡️", lo1: "🗂️", lo2: "🔍", lo3: "❄️", lo4: "💡", results: "🏆" };

function renderHome() {
  var menu = document.getElementById("home-menu");
  menu.innerHTML = "";

  for (var i = 0; i < SCREEN_ORDER.length; i++) {
    var name = SCREEN_ORDER[i];
    var unlocked = isUnlocked(name);
    var status = "";   // nothing shown until the step is done
    if (!unlocked) status = t("statusLocked");
    if (progress.done[name]) status = t("statusDone");

    var card = document.createElement("button");
    card.type = "button";
    card.className = "menu-card";
    card.disabled = !unlocked;
    card.innerHTML =
      '<span class="menu-num">' + (i + 1) + '</span>' +
      '<span class="menu-icon">' + MENU_ICONS[name] + '</span>' +
      '<span class="menu-name">' + t("menu_" + name) + '</span>' +
      '<span class="menu-status">' + status + '</span>';
    card.onclick = makeOpener(name);
    menu.appendChild(card);
  }

  renderBadges(document.getElementById("home-badges"));
}

// Returns a function that opens a screen (used for the menu cards)
function makeOpener(name) {
  return function () { showScreen(name); };
}

function resetEverything() {
  if (!confirm(t("resetConfirm"))) return;
  var keepLang = progress.lang;
  var keepSound = progress.sound;
  progress = newProgress();
  progress.lang = keepLang;
  progress.sound = keepSound;
  saveProgress();
  updateTopBar();
  renderHome();
}

screenHandlers.home = { open: renderHome, refresh: renderHome };


// -----------------------------------------------------
// SECTION: Points and badges
// -----------------------------------------------------
function addPoints(amount) {
  progress.points += amount;
  saveProgress();
  updateTopBar();
}

function giveBadge(id) {
  if (progress.badges.indexOf(id) !== -1) return;   // already has it
  progress.badges.push(id);
  saveProgress();

  for (var i = 0; i < BADGES.length; i++) {
    if (BADGES[i].id === id) {
      showToast(BADGES[i].icon + " " + t("newBadge") + ": " + tr(BADGES[i]));
    }
  }
  playSound("badge");
}

// Shows all badges; earned ones are coloured, others are faded
function renderBadges(container) {
  container.innerHTML = "";
  for (var i = 0; i < BADGES.length; i++) {
    var badge = BADGES[i];
    var earned = progress.badges.indexOf(badge.id) !== -1;
    var div = document.createElement("div");
    div.className = "badge" + (earned ? " earned" : "");
    div.innerHTML = '<span class="badge-icon">' + badge.icon + '</span><span>' + tr(badge) + '</span>';
    container.appendChild(div);
  }
}


// -----------------------------------------------------
// SECTION: Pop-up message (toast)
// Shows a short message at the bottom for 3 seconds.
// -----------------------------------------------------
var toastTimer = null;

function showToast(message) {
  var toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.hidden = true; }, 3000);
}


// -----------------------------------------------------
// SECTION: Sound effects
// Simple beeps made by the browser (no sound files needed).
// "correct" = two happy notes, "wrong" = one low note,
// "badge" = four rising notes.
// -----------------------------------------------------
var audioContext = null;

function playNote(frequency, startTime, length, waveType) {
  var oscillator = audioContext.createOscillator();
  var volume = audioContext.createGain();
  oscillator.type = waveType;
  oscillator.frequency.value = frequency;
  volume.gain.setValueAtTime(0.2, startTime);
  volume.gain.exponentialRampToValueAtTime(0.001, startTime + length);
  oscillator.connect(volume);
  volume.connect(audioContext.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + length);
}

function playSound(type) {
  if (!progress.sound) return;
  try {
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    var now = audioContext.currentTime;
    if (type === "correct") {
      playNote(660, now, 0.15, "sine");
      playNote(880, now + 0.12, 0.25, "sine");
    } else if (type === "wrong") {
      playNote(200, now, 0.35, "triangle");
    } else if (type === "badge") {
      playNote(523, now, 0.15, "sine");
      playNote(659, now + 0.12, 0.15, "sine");
      playNote(784, now + 0.24, 0.15, "sine");
      playNote(1047, now + 0.36, 0.35, "sine");
    }
  } catch (e) {
    // Sound is not supported. The app still works without it.
  }
}


// -----------------------------------------------------
// SECTION: Learn screen
// Three particle boxes (solid, liquid, gas) with a pause button.
// -----------------------------------------------------
var learnBoxes = [];

function setupLearn() {
  learnBoxes.push(new ParticleBox(document.getElementById("learn-solid"), "solid"));
  learnBoxes.push(new ParticleBox(document.getElementById("learn-liquid"), "liquid"));
  learnBoxes.push(new ParticleBox(document.getElementById("learn-gas"), "gas"));

  document.getElementById("learn-pause").onclick = function () {
    for (var i = 0; i < learnBoxes.length; i++) {
      learnBoxes[i].paused = !learnBoxes[i].paused;
    }
    updatePauseButton();
  };

  document.getElementById("learn-next").onclick = function () {
    markDone("learn");
    showScreen("lab");
  };
}

function updatePauseButton() {
  document.getElementById("learn-pause").textContent = learnBoxes[0].paused ? t("play") : t("pause");
}

screenHandlers.learn = { open: updatePauseButton, refresh: updatePauseButton };


// -----------------------------------------------------
// SECTION: Results screen
// A table with each LO's score, its pass standard and status.
// -----------------------------------------------------
var LO_LIST = ["lo1", "lo2", "lo3", "lo4"];

function renderResults() {
  var body = document.getElementById("results-body");
  body.innerHTML = "";

  for (var i = 0; i < LO_LIST.length; i++) {
    var lo = LO_LIST[i];
    var result = progress.results[lo];
    var scoreText = "–";
    var statusText = t("statusNone");
    if (result) {
      scoreText = result.score + " / " + result.total;
      statusText = result.pass ? t("statusPass") : t("statusFail");
    }

    var row = document.createElement("tr");
    row.innerHTML =
      "<td>" + t("res_" + lo) + "</td>" +
      "<td>" + scoreText + "</td>" +
      "<td>" + t("std_" + lo) + "</td>" +
      "<td>" + statusText + "</td>";
    body.appendChild(row);
  }

  document.getElementById("results-points").textContent = "⭐ " + progress.points;
  renderBadges(document.getElementById("results-badges"));
  markDone("results");
}

screenHandlers.results = { open: renderResults, refresh: renderResults };


// -----------------------------------------------------
// SECTION: Start the app
// Runs once when the page has loaded: connects the buttons,
// prepares every screen, then opens the home screen.
// -----------------------------------------------------
function startApp() {
  document.getElementById("btn-home").onclick = function () { showScreen("home"); };
  document.getElementById("btn-lang").onclick = toggleLanguage;
  document.getElementById("btn-sound").onclick = toggleSound;
  document.getElementById("btn-reset").onclick = resetEverything;
  document.getElementById("results-home").onclick = function () { showScreen("home"); };

  setupLearn();
  setupLab();       // in lab.js
  setupQuizzes();   // in quiz.js

  applyLanguage();
  showScreen("home");
}

window.addEventListener("load", startApp);
