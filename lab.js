// =====================================================
// lab.js
// The Transition Lab: one box of water particles and a
// thermometer. Heating and cooling changes the state, and
// 4 "watch" buttons play each change step by step.
// =====================================================


// -----------------------------------------------------
// SECTION: Lab variables
// -----------------------------------------------------
var labBox = null;          // the particle box of the lab
var labTemp = 20;           // current temperature in °C
var labTimer = null;        // timer of the animation that is playing
var labLastChange = null;   // last change shown, e.g. { keys: ["melting"], heating: true }
var labCaption = null;      // caption shown, e.g. { index: 0, line: 2 }


// -----------------------------------------------------
// SECTION: Which state is water at a temperature?
// 0 °C and below = ice, 100 °C and above = water vapour.
// -----------------------------------------------------
function stateForTemp(temp) {
  if (temp <= 0) return "solid";
  if (temp < 100) return "liquid";
  return "gas";
}


// -----------------------------------------------------
// SECTION: Name of the change between two states
// Returns a list, because jumping from ice straight to gas
// passes through melting and then boiling.
// -----------------------------------------------------
function changesBetween(fromState, toState) {
  var order = ["solid", "liquid", "gas"];
  var from = order.indexOf(fromState);
  var to = order.indexOf(toState);
  var names = [];

  if (from < to) {                       // heating up
    if (from === 0) names.push("melting");
    if (to === 2) names.push("boiling");
  } else if (from > to) {                // cooling down
    if (from === 2) names.push("condensation");
    if (to === 0) names.push("freezing");
  }
  return names;
}


// -----------------------------------------------------
// SECTION: Set the temperature
// Moves the slider, updates the numbers, and if the state
// changed, animates the particles and shows the change banner.
// -----------------------------------------------------
function setLabTemp(newTemp) {
  newTemp = Math.round(Math.max(-10, Math.min(110, newTemp)));
  var oldState = stateForTemp(labTemp);
  var newState = stateForTemp(newTemp);
  var heating = newTemp > labTemp;

  labTemp = newTemp;
  document.getElementById("lab-slider").value = newTemp;

  if (oldState !== newState) {
    labBox.setState(newState);
    labLastChange = { keys: changesBetween(oldState, newState), heating: heating };
  }
  updateLabReadout();
}


// -----------------------------------------------------
// SECTION: Show the numbers, the change banner and caption
// -----------------------------------------------------
function updateLabReadout() {
  document.getElementById("lab-temp").textContent = labTemp + " °C";

  var stateElement = document.getElementById("lab-state");
  stateElement.textContent = t(stateForTemp(labTemp));
  stateElement.style.color = "var(" + STATE_COLOUR[stateForTemp(labTemp)] + ")";

  // Banner: e.g. "Peleburan · Menerima haba" in orange
  var banner = document.getElementById("lab-change");
  if (labLastChange) {
    var names = [];
    for (var i = 0; i < labLastChange.keys.length; i++) {
      names.push(t("change_" + labLastChange.keys[i]));
    }
    var arrow = labLastChange.heating ? "🔥 " : "❄️ ";
    var heatWord = labLastChange.heating ? t("gainHeat") : t("loseHeat");
    banner.textContent = arrow + names.join(" → ") + " · " + heatWord;
    banner.className = "change-banner " + (labLastChange.heating ? "heat" : "cool");
    banner.hidden = false;
  } else {
    banner.hidden = true;
  }

  // Caption of the animation that is playing (or just finished)
  var caption = document.getElementById("lab-caption");
  if (labCaption) {
    caption.textContent = tr(LAB_CHANGES[labCaption.index].captions)[labCaption.line];
  } else {
    caption.textContent = "";
  }
}


// -----------------------------------------------------
// SECTION: Play one of the 4 changes
// Starts at the "from" temperature and moves to the "to"
// temperature in 80 small steps (about 8 seconds), showing
// the 4 caption lines one after another.
// -----------------------------------------------------
function playLabChange(index) {
  stopLabAnimation();
  var change = LAB_CHANGES[index];
  var totalSteps = 80;
  var stepNumber = 0;

  // Jump to the start without showing a change
  labTemp = change.from;
  labBox.reset(stateForTemp(change.from));
  labLastChange = null;
  labCaption = { index: index, line: 0 };
  document.getElementById("lab-slider").value = labTemp;
  setLabButtonsEnabled(false);
  updateLabReadout();

  labTimer = setInterval(function () {
    stepNumber++;
    var temp = change.from + (change.to - change.from) * stepNumber / totalSteps;
    var lineCount = change.captions.ms.length;
    labCaption.line = Math.min(lineCount - 1, Math.floor(stepNumber / totalSteps * lineCount));
    setLabTemp(temp);

    if (stepNumber >= totalSteps) {
      stopLabAnimation();
      markWatched(change.id);
    }
  }, 100);
}

function stopLabAnimation() {
  if (labTimer) clearInterval(labTimer);
  labTimer = null;
  setLabButtonsEnabled(true);
}

// While an animation plays, the pupil cannot move the thermometer
function setLabButtonsEnabled(enabled) {
  document.getElementById("lab-slider").disabled = !enabled;
  document.getElementById("lab-heat").disabled = !enabled;
  document.getElementById("lab-cool").disabled = !enabled;
  var watchButtons = document.querySelectorAll("#lab-cards button");
  for (var i = 0; i < watchButtons.length; i++) {
    watchButtons[i].disabled = !enabled;
  }
}


// -----------------------------------------------------
// SECTION: Remember which animations were watched
// Watching all 4 gives the "Lab Explorer" badge.
// -----------------------------------------------------
function markWatched(id) {
  progress.watched[id] = true;
  saveProgress();
  renderLabCards();

  var allWatched = true;
  for (var i = 0; i < LAB_CHANGES.length; i++) {
    if (!progress.watched[LAB_CHANGES[i].id]) allWatched = false;
  }
  if (allWatched) {
    addPoints(20);
    giveBadge("lab");
  }
}


// -----------------------------------------------------
// SECTION: The 4 change cards under the lab
// Each card: icon, name, from → to, everyday example, watch button.
// Orange top = gains heat, blue top = loses heat.
// -----------------------------------------------------
function renderLabCards() {
  var container = document.getElementById("lab-cards");
  container.innerHTML = "";

  for (var i = 0; i < LAB_CHANGES.length; i++) {
    var change = LAB_CHANGES[i];
    var fromState = stateForTemp(change.from);
    var toState = stateForTemp(change.to);
    var heatWord = change.heating ? t("gainHeat") : t("loseHeat");

    var card = document.createElement("div");
    card.className = "change-card " + (change.heating ? "heat" : "cool");
    card.innerHTML =
      '<span class="icon">' + change.icon + '</span>' +
      '<h3>' + t("change_" + change.id) + '</h3>' +
      '<p class="from-to">' + t(fromState) + ' → ' + t(toState) + ' · ' + heatWord + '</p>' +
      '<p>' + tr(change.example) + '</p>';

    var button = document.createElement("button");
    button.type = "button";
    button.className = "ctl";
    button.textContent = progress.watched[change.id] ? t("watched") : t("watch");
    button.disabled = labTimer !== null;
    button.onclick = makeLabPlayer(i);
    card.appendChild(button);

    container.appendChild(card);
  }
}

// Returns a function that plays change number "index"
function makeLabPlayer(index) {
  return function () { playLabChange(index); };
}


// -----------------------------------------------------
// SECTION: Set up the lab (called once by main.js)
// Connects the slider and the buttons.
// -----------------------------------------------------
function setupLab() {
  labBox = new ParticleBox(document.getElementById("lab-canvas"), stateForTemp(labTemp));

  document.getElementById("lab-slider").oninput = function () {
    labCaption = null;
    setLabTemp(Number(this.value));
  };
  document.getElementById("lab-heat").onclick = function () {
    labCaption = null;
    setLabTemp(labTemp + 10);
  };
  document.getElementById("lab-cool").onclick = function () {
    labCaption = null;
    setLabTemp(labTemp - 10);
  };
  document.getElementById("lab-next").onclick = function () {
    stopLabAnimation();
    markDone("lab");
    showScreen("lo1");
  };
}

function openLab() {
  renderLabCards();
  updateLabReadout();
}

screenHandlers.lab = { open: openLab, refresh: openLab };
