// =====================================================
// quiz.js
// The 4 assessments, one for each learning objective:
//   LO1 - drag 5 items into Solid / Liquid / Gas   (pass 4/5)
//   LO2 - arrangement + movement of each state     (pass 3/3)
//   LO3 - predict the change (heated or cooled)    (pass 4/5)
//   LO4 - choose the correct explanation          (pass 4/5)
// =====================================================


// -----------------------------------------------------
// SECTION: Shared helpers
// -----------------------------------------------------

// Returns a new list in random order
function shuffle(list) {
  var copy = list.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// Makes one answer button for LO2 and LO3
function makeOption(text, className, disabled, onClick) {
  var button = document.createElement("button");
  button.type = "button";
  button.className = "option " + className;
  button.textContent = text;
  button.disabled = disabled;
  button.onclick = onClick;
  return button;
}

// Saves the score of a quiz, unlocks the next step and gives the badge
function saveResult(lo, score, total, passMark) {
  var pass = score >= passMark;
  progress.results[lo] = { score: score, total: total, pass: pass };
  markDone(lo);
  if (pass) giveBadge(lo);
  saveProgress();
}

// Shows the end-of-quiz panel: score, pass/fail, Try again, Continue
function showResultPanel(lo, onRetry, nextScreen) {
  var result = progress.results[lo];
  var panel = document.getElementById(lo + "-result");
  panel.hidden = false;
  panel.className = "result " + (result.pass ? "pass" : "fail");
  panel.innerHTML =
    "<h2>" + (result.pass ? t("passed") : t("notPassed")) + "</h2>" +
    '<p class="big">' + result.score + " / " + result.total + "</p>" +
    '<p class="hint">' + t("std_" + lo) + "</p>";

  var row = document.createElement("div");
  row.className = "row";

  var retryButton = document.createElement("button");
  retryButton.type = "button";
  retryButton.className = "ctl";
  retryButton.textContent = t("tryAgain");
  retryButton.onclick = onRetry;
  row.appendChild(retryButton);

  var nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "btn-main";
  nextButton.textContent = (nextScreen === "results") ? t("seeResults") : t("continue");
  nextButton.onclick = function () { showScreen(nextScreen); };
  row.appendChild(nextButton);

  panel.appendChild(row);
}


// =====================================================
// LO1: Classify 5 everyday items
// =====================================================

// -----------------------------------------------------
// SECTION: LO1 - quiz state
// items = the 5 picked items, each with where the pupil put it.
// -----------------------------------------------------
var lo1 = { items: [], finished: false, selected: null };   // selected = card clicked (click-to-place)

// Picks 5 random items, making sure solid, liquid and gas all appear
function startLo1() {
  var chosen;
  do {
    chosen = shuffle(LO1_ITEMS).slice(0, 5);
  } while (!hasEveryState(chosen));

  lo1.items = [];
  for (var i = 0; i < chosen.length; i++) {
    lo1.items.push({ item: chosen[i], placedIn: null });
  }
  lo1.finished = false;
  lo1.selected = null;
  document.getElementById("lo1-result").hidden = true;
  renderLo1();
}

function hasEveryState(items) {
  var found = { solid: false, liquid: false, gas: false };
  for (var i = 0; i < items.length; i++) found[items[i].state] = true;
  return found.solid && found.liquid && found.gas;
}


// -----------------------------------------------------
// SECTION: LO1 - draw the tray and the 3 bins
// Items not placed yet sit in the tray and can be dragged.
// Placed items show a tick, or a cross with the right answer.
// -----------------------------------------------------
function renderLo1() {
  var tray = document.getElementById("lo1-tray");
  tray.innerHTML = "";
  var correctCount = 0;

  var states = ["solid", "liquid", "gas"];
  for (var s = 0; s < states.length; s++) {
    document.querySelector("#lo1-bin-" + states[s] + " .bin-items").innerHTML = "";
  }

  for (var i = 0; i < lo1.items.length; i++) {
    var entry = lo1.items[i];
    var card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = '<div class="icon">' + entry.item.icon + '</div><div class="name">' + tr(entry.item) + '</div>';

    if (entry.placedIn === null) {
      // Not placed yet: can be dragged, or clicked and then a bin clicked
      card.draggable = true;
      card.setAttribute("data-index", i);
      if (lo1.selected === i) card.className += " selected";
      card.ondragstart = function (event) {
        event.dataTransfer.setData("text/plain", this.getAttribute("data-index"));
      };
      card.onclick = function () {
        lo1.selected = Number(this.getAttribute("data-index"));
        renderLo1();
      };
      tray.appendChild(card);
    } else {
      // Placed: show if it was right
      var right = entry.placedIn === entry.item.state;
      if (right) correctCount++;
      card.className += right ? " right" : " wrong";
      card.innerHTML += '<div class="mark">' + (right ? "✔ " + t("correct") : "✘ → " + t(entry.item.state)) + '</div>';
      document.querySelector("#lo1-bin-" + entry.placedIn + " .bin-items").appendChild(card);
    }
  }

  document.getElementById("lo1-score").textContent = t("score") + ": " + correctCount + " / 5";
  if (lo1.finished) showResultPanel("lo1", startLo1, "lo2");
}


// -----------------------------------------------------
// SECTION: LO1 - an item is dropped into a bin
// Gives feedback straight away (sound + colour) and
// finishes the quiz when all 5 are placed.
// -----------------------------------------------------
function placeLo1Item(index, state) {
  var entry = lo1.items[index];
  if (!entry || entry.placedIn !== null) return;

  entry.placedIn = state;
  lo1.selected = null;
  if (state === entry.item.state) {
    addPoints(10);
    playSound("correct");
  } else {
    playSound("wrong");
  }

  // All placed? Then save the score
  var placedCount = 0;
  var correctCount = 0;
  for (var i = 0; i < lo1.items.length; i++) {
    if (lo1.items[i].placedIn !== null) placedCount++;
    if (lo1.items[i].placedIn === lo1.items[i].item.state) correctCount++;
  }
  if (placedCount === lo1.items.length) {
    lo1.finished = true;
    saveResult("lo1", correctCount, 5, 4);
  }
  renderLo1();
}


// -----------------------------------------------------
// SECTION: LO1 - make the bins accept dropped items
// Dragging works, and so does clicking a card then a bin.
// -----------------------------------------------------
function setupLo1() {
  var bins = document.querySelectorAll("#screen-lo1 .bin");
  for (var i = 0; i < bins.length; i++) {
    bins[i].onclick = function () {
      if (lo1.selected !== null) placeLo1Item(lo1.selected, this.getAttribute("data-state"));
    };
    bins[i].ondragover = function (event) {
      event.preventDefault();             // allows dropping here
      this.classList.add("over");
    };
    bins[i].ondragleave = function () {
      this.classList.remove("over");
    };
    bins[i].ondrop = function (event) {
      event.preventDefault();
      this.classList.remove("over");
      var index = Number(event.dataTransfer.getData("text/plain"));
      placeLo1Item(index, this.getAttribute("data-state"));
    };
  }
}

screenHandlers.lo1 = {
  open: function () { if (lo1.items.length === 0) startLo1(); else renderLo1(); },
  refresh: renderLo1
};


// =====================================================
// LO2: Describe particle arrangement and movement
// =====================================================

// -----------------------------------------------------
// SECTION: LO2 - quiz state
// One round per state. The answer options use the same
// sentences as the Learn screen (e.g. "solidArr").
// -----------------------------------------------------
var LO2_STATES = ["solid", "liquid", "gas"];
var lo2Box = null;
var lo2 = {
  round: 0, correct: 0, started: false, finished: false, checked: false,
  arrangeChoice: null, moveChoice: null, arrangeOrder: [], moveOrder: []
};

function startLo2() {
  lo2.round = 0;
  lo2.correct = 0;
  lo2.started = true;
  lo2.finished = false;
  document.getElementById("lo2-result").hidden = true;
  document.getElementById("lo2-quiz").hidden = false;
  newRoundLo2();
}

function newRoundLo2() {
  lo2.checked = false;
  lo2.arrangeChoice = null;
  lo2.moveChoice = null;
  lo2.arrangeOrder = shuffle(LO2_STATES);
  lo2.moveOrder = shuffle(LO2_STATES);
  lo2Box.reset(LO2_STATES[lo2.round]);
  renderLo2();
}


// -----------------------------------------------------
// SECTION: LO2 - draw the question
// -----------------------------------------------------
function renderLo2() {
  document.getElementById("lo2-score").textContent = t("score") + ": " + lo2.correct + " / 3";

  if (lo2.finished) {
    document.getElementById("lo2-quiz").hidden = true;
    showResultPanel("lo2", startLo2, "lo3");
    return;
  }

  var state = LO2_STATES[lo2.round];
  var title = document.getElementById("lo2-state");
  title.textContent = (lo2.round + 1) + " / 3 · " + t(state);
  title.style.color = "var(" + STATE_COLOUR[state] + ")";

  // Arrangement options
  var arrangeBox = document.getElementById("lo2-arrange");
  arrangeBox.innerHTML = "";
  for (var i = 0; i < lo2.arrangeOrder.length; i++) {
    var key = lo2.arrangeOrder[i];
    arrangeBox.appendChild(makeOption(t(key + "Arr"), optionClass(key, lo2.arrangeChoice, state), lo2.checked, chooseLo2("arrange", key)));
  }

  // Movement options
  var moveBox = document.getElementById("lo2-move");
  moveBox.innerHTML = "";
  for (var j = 0; j < lo2.moveOrder.length; j++) {
    var moveKey = lo2.moveOrder[j];
    moveBox.appendChild(makeOption(t(moveKey + "Move"), optionClass(moveKey, lo2.moveChoice, state), lo2.checked, chooseLo2("move", moveKey)));
  }

  // Check / Next buttons
  var checkButton = document.getElementById("lo2-check");
  checkButton.hidden = lo2.checked;
  checkButton.disabled = (lo2.arrangeChoice === null || lo2.moveChoice === null);
  var nextButton = document.getElementById("lo2-next");
  nextButton.hidden = !lo2.checked;
  nextButton.textContent = (lo2.round === 2) ? t("seeScore") : t("next");

  // Feedback after checking
  var feedback = document.getElementById("lo2-feedback");
  feedback.className = "fb";
  feedback.textContent = "";
  if (lo2.checked) {
    var right = (lo2.arrangeChoice === state && lo2.moveChoice === state);
    feedback.className = "fb " + (right ? "ok" : "no");
    feedback.textContent = (right ? t("correct") : t("wrong")) + " " + t("why_" + state);
  }
}

// Colour of an option: selected before checking, right/wrong after
function optionClass(key, chosen, answer) {
  if (!lo2.checked) return (key === chosen) ? "selected" : "";
  if (key === answer) return "right";
  if (key === chosen) return "wrong";
  return "";
}

// Returns a function that saves the pupil's choice
function chooseLo2(question, key) {
  return function () {
    if (question === "arrange") lo2.arrangeChoice = key;
    else lo2.moveChoice = key;
    renderLo2();
  };
}


// -----------------------------------------------------
// SECTION: LO2 - check the answer and go to the next state
// Both parts (arrangement AND movement) must be right.
// -----------------------------------------------------
function checkLo2() {
  var state = LO2_STATES[lo2.round];
  lo2.checked = true;
  if (lo2.arrangeChoice === state && lo2.moveChoice === state) {
    lo2.correct++;
    addPoints(10);
    playSound("correct");
  } else {
    playSound("wrong");
  }
  renderLo2();
}

function nextLo2() {
  if (lo2.round === LO2_STATES.length - 1) {
    lo2.finished = true;
    saveResult("lo2", lo2.correct, 3, 3);
    renderLo2();
  } else {
    lo2.round++;
    newRoundLo2();
  }
}

screenHandlers.lo2 = {
  open: function () { if (!lo2.started) startLo2(); else renderLo2(); },
  refresh: renderLo2
};


// =====================================================
// LO3: Predict the new state and name the change
// =====================================================

// -----------------------------------------------------
// SECTION: LO3 - quiz state
// The 5 situations from lang.js, in random order.
// -----------------------------------------------------
var LO3_STATE_OPTIONS = ["solid", "liquid", "gas"];
var LO3_CHANGE_OPTIONS = ["melting", "freezing", "boiling", "condensation"];
var lo3Box = null;
var lo3 = { rounds: [], round: 0, correct: 0, finished: false, checked: false, stateChoice: null, changeChoice: null };

function startLo3() {
  // Pick 5 situations, making sure all 4 changes appear
  do {
    lo3.rounds = shuffle(LO3_SCENARIOS).slice(0, 5);
  } while (!hasEveryChange(lo3.rounds));
  lo3.round = 0;
  lo3.correct = 0;
  lo3.finished = false;
  document.getElementById("lo3-result").hidden = true;
  document.getElementById("lo3-quiz").hidden = false;
  newRoundLo3();
}

// True when the list has melting, freezing, boiling and condensation
function hasEveryChange(list) {
  var found = {};
  for (var i = 0; i < list.length; i++) found[list[i].change] = true;
  return found.melting && found.freezing && found.boiling && found.condensation;
}

function newRoundLo3() {
  lo3.checked = false;
  lo3.stateChoice = null;
  lo3.changeChoice = null;
  startLo3Loop();
  renderLo3();
}


// -----------------------------------------------------
// SECTION: LO3 - loop the change animation (like a GIF)
// Shows the start state for 1.5 s, changes it into the new
// state, holds that for 3.5 s, then starts again.
// -----------------------------------------------------
var LO3_START_TIME = 1500;   // ms showing the start state
var LO3_END_TIME = 3500;     // ms showing the new state
var lo3LoopTimer = null;

function startLo3Loop() {
  stopLo3Loop();
  var scenario = lo3.rounds[lo3.round];

  // Part 1: start state, and restart the progress bar
  lo3Box.reset(scenario.from);
  restartLo3Bar(scenario);

  lo3LoopTimer = setTimeout(function () {
    // Part 2: change smoothly into the new state
    lo3Box.setState(scenario.to);

    // Part 3: after a pause, play it again
    lo3LoopTimer = setTimeout(startLo3Loop, LO3_END_TIME);
  }, LO3_START_TIME);
}

function stopLo3Loop() {
  clearTimeout(lo3LoopTimer);
  lo3LoopTimer = null;
}


// -----------------------------------------------------
// SECTION: LO3 - progress bar under the animation
// The bar fills from left to right once per loop, changing
// colour from the start state to the new state.
// -----------------------------------------------------
var lo3LoopStartTime = 0;

// Called at the start of every loop: empty the bar and set its colours
function restartLo3Bar(scenario) {
  lo3LoopStartTime = performance.now();
  var fill = document.getElementById("lo3-bar-fill");
  fill.style.width = "0%";
  fill.style.background = "linear-gradient(to right, var(" + STATE_COLOUR[scenario.from] + "), var(" + STATE_COLOUR[scenario.to] + "))";
}

// Runs every frame: bar width = how far we are in the current loop
function animateLo3Bar() {
  var fill = document.getElementById("lo3-bar-fill");
  if (fill.offsetParent !== null) {   // only when Quiz 3 is showing
    var fraction = (performance.now() - lo3LoopStartTime) / (LO3_START_TIME + LO3_END_TIME);
    fill.style.width = Math.min(100, fraction * 100) + "%";
  }
  requestAnimationFrame(animateLo3Bar);
}


// -----------------------------------------------------
// SECTION: LO3 - draw the situation and the options
// -----------------------------------------------------
function renderLo3() {
  document.getElementById("lo3-score").textContent = t("score") + ": " + lo3.correct + " / 5";

  if (lo3.finished) {
    document.getElementById("lo3-quiz").hidden = true;
    showResultPanel("lo3", startLo3, "lo4");
    return;
  }

  var scenario = lo3.rounds[lo3.round];
  document.getElementById("lo3-icon").textContent = scenario.icon;
  document.getElementById("lo3-number").textContent = (lo3.round + 1) + " / 5";
  document.getElementById("lo3-text").textContent = tr(scenario.text);
  document.getElementById("lo3-start").textContent = t("startState") + ": " + t(scenario.from);

  // New state options
  var stateBox = document.getElementById("lo3-states");
  stateBox.innerHTML = "";
  for (var i = 0; i < LO3_STATE_OPTIONS.length; i++) {
    var key = LO3_STATE_OPTIONS[i];
    stateBox.appendChild(makeOption(t(key), lo3OptionClass(key, lo3.stateChoice, scenario.to), lo3.checked, chooseLo3("state", key)));
  }

  // Change name options
  var changeBox = document.getElementById("lo3-changes");
  changeBox.innerHTML = "";
  for (var j = 0; j < LO3_CHANGE_OPTIONS.length; j++) {
    var changeKey = LO3_CHANGE_OPTIONS[j];
    changeBox.appendChild(makeOption(t("change_" + changeKey), lo3OptionClass(changeKey, lo3.changeChoice, scenario.change), lo3.checked, chooseLo3("change", changeKey)));
  }

  // Check / Next buttons
  var checkButton = document.getElementById("lo3-check");
  checkButton.hidden = lo3.checked;
  checkButton.disabled = (lo3.stateChoice === null || lo3.changeChoice === null);
  var nextButton = document.getElementById("lo3-next");
  nextButton.hidden = !lo3.checked;
  nextButton.textContent = (lo3.round === lo3.rounds.length - 1) ? t("seeScore") : t("next");

  // Feedback after checking
  var feedback = document.getElementById("lo3-feedback");
  feedback.className = "fb";
  feedback.textContent = "";
  if (lo3.checked) {
    var right = (lo3.stateChoice === scenario.to && lo3.changeChoice === scenario.change);
    feedback.className = "fb " + (right ? "ok" : "no");
    var start = right ? t("correct") : t("wrong") + " " + t("answerIs") + " " + t(scenario.to) + ", " + t("change_" + scenario.change) + ".";
    feedback.textContent = start + " " + tr(scenario.why);
  }
}

// Colour of an LO3 option: selected before checking, right/wrong after
function lo3OptionClass(key, chosen, answer) {
  if (!lo3.checked) return (key === chosen) ? "selected" : "";
  if (key === answer) return "right";
  if (key === chosen) return "wrong";
  return "";
}

function chooseLo3(question, key) {
  return function () {
    if (question === "state") lo3.stateChoice = key;
    else lo3.changeChoice = key;
    renderLo3();
  };
}


// -----------------------------------------------------
// SECTION: LO3 - check the prediction
// Both the new state AND the change name must be right.
// The animation keeps looping so the pupil can see why.
// -----------------------------------------------------
function checkLo3() {
  var scenario = lo3.rounds[lo3.round];
  lo3.checked = true;
  if (lo3.stateChoice === scenario.to && lo3.changeChoice === scenario.change) {
    lo3.correct++;
    addPoints(10);
    playSound("correct");
  } else {
    playSound("wrong");
  }
  renderLo3();
}

function nextLo3() {
  if (lo3.round === lo3.rounds.length - 1) {
    stopLo3Loop();
    lo3.finished = true;
    saveResult("lo3", lo3.correct, 5, 4);
    renderLo3();
  } else {
    lo3.round++;
    newRoundLo3();
  }
}

screenHandlers.lo3 = {
  open: function () { if (lo3.rounds.length === 0) startLo3(); else renderLo3(); },
  refresh: renderLo3
};


// =====================================================
// LO4: Choose the correct explanation of a situation
// =====================================================

// -----------------------------------------------------
// SECTION: LO4 - quiz state
// The 5 situations from lang.js, in random order. In each
// round the 2 explanations are also shuffled.
// -----------------------------------------------------
var lo4 = { rounds: [], round: 0, correct: 0, finished: false, checked: false, choice: null, order: [] };

function startLo4() {
  lo4.rounds = shuffle(LO4_SCENARIOS);
  lo4.round = 0;
  lo4.correct = 0;
  lo4.finished = false;
  document.getElementById("lo4-result").hidden = true;
  document.getElementById("lo4-quiz").hidden = false;
  newRoundLo4();
}

function newRoundLo4() {
  lo4.checked = false;
  lo4.choice = null;
  lo4.order = shuffle(["right", "wrong"]);
  renderLo4();
}


// -----------------------------------------------------
// SECTION: LO4 - draw the situation and the 2 explanations
// -----------------------------------------------------
function renderLo4() {
  document.getElementById("lo4-score").textContent = t("score") + ": " + lo4.correct + " / 5";

  if (lo4.finished) {
    document.getElementById("lo4-quiz").hidden = true;
    showResultPanel("lo4", startLo4, "results");
    return;
  }

  var scenario = lo4.rounds[lo4.round];
  document.getElementById("lo4-icon").textContent = scenario.icon;
  document.getElementById("lo4-number").textContent = (lo4.round + 1) + " / 5";
  document.getElementById("lo4-text").textContent = tr(scenario.text);

  // The 2 explanations (option A and B)
  var optionBox = document.getElementById("lo4-options");
  optionBox.innerHTML = "";
  var letters = ["A", "B"];
  for (var i = 0; i < lo4.order.length; i++) {
    var key = lo4.order[i];
    var className = "";
    if (!lo4.checked && key === lo4.choice) className = "selected";
    if (lo4.checked && key === "right") className = "right";
    if (lo4.checked && key === lo4.choice && key === "wrong") className = "wrong";
    optionBox.appendChild(makeOption(letters[i] + ". " + tr(scenario[key]), className, lo4.checked, chooseLo4(key)));
  }

  // Check / Next buttons
  var checkButton = document.getElementById("lo4-check");
  checkButton.hidden = lo4.checked;
  checkButton.disabled = (lo4.choice === null);
  var nextButton = document.getElementById("lo4-next");
  nextButton.hidden = !lo4.checked;
  nextButton.textContent = (lo4.round === lo4.rounds.length - 1) ? t("seeScore") : t("next");

  // Feedback after checking
  var feedback = document.getElementById("lo4-feedback");
  feedback.className = "fb";
  feedback.textContent = "";
  if (lo4.checked) {
    var right = (lo4.choice === "right");
    feedback.className = "fb " + (right ? "ok" : "no");
    feedback.textContent = right ? t("correct") : t("wrong") + " " + t("answerIs") + " " + tr(scenario.right);
  }
}

// Returns a function that saves the pupil's choice
function chooseLo4(key) {
  return function () {
    lo4.choice = key;
    renderLo4();
  };
}


// -----------------------------------------------------
// SECTION: LO4 - check the answer and go to the next situation
// -----------------------------------------------------
function checkLo4() {
  lo4.checked = true;
  if (lo4.choice === "right") {
    lo4.correct++;
    addPoints(10);
    playSound("correct");
  } else {
    playSound("wrong");
  }
  renderLo4();
}

function nextLo4() {
  if (lo4.round === lo4.rounds.length - 1) {
    lo4.finished = true;
    saveResult("lo4", lo4.correct, 5, 4);
    renderLo4();
  } else {
    lo4.round++;
    newRoundLo4();
  }
}

screenHandlers.lo4 = {
  open: function () { if (lo4.rounds.length === 0) startLo4(); else renderLo4(); },
  refresh: renderLo4
};


// -----------------------------------------------------
// SECTION: LO4 - cold glass animation
// Water vapour particles float in the air. When one touches
// the cold glass, it turns into a water drop that slides down.
// -----------------------------------------------------
var GLASS = { left: 0.36, right: 0.64, top: 0.3, bottom: 0.88 };
var glassScene = { canvas: null, ctx: null, size: 0, vapour: [], drops: [], lastTime: 0 };

// A new vapour particle somewhere in the air beside the glass
function newVapour() {
  var leftSide = Math.random() < 0.5;
  var move = randomDirection(0.12);
  return {
    x: leftSide ? randomBetween(0.04, 0.25) : randomBetween(0.75, 0.96),
    y: randomBetween(0.1, 0.85),
    vx: move.x,
    vy: move.y
  };
}

function setupGlassScene() {
  glassScene.canvas = document.getElementById("lo4-canvas");
  glassScene.ctx = glassScene.canvas.getContext("2d");
  for (var i = 0; i < 14; i++) glassScene.vapour.push(newVapour());
  glassScene.lastTime = performance.now();
  requestAnimationFrame(animateGlassScene);
}

// Moves vapour, turns vapour that touches the glass into drops
function stepGlassScene(dt) {
  for (var i = 0; i < glassScene.vapour.length; i++) {
    var v = glassScene.vapour[i];
    v.x += v.vx * dt;
    v.y += v.vy * dt;
    if (v.x < 0.02 || v.x > 0.98) v.vx = -v.vx;
    if (v.y < 0.05 || v.y > 0.86) v.vy = -v.vy;

    var touchesLeft = v.x > GLASS.left - 0.03 && v.x < GLASS.left + 0.02;
    var touchesRight = v.x < GLASS.right + 0.03 && v.x > GLASS.right - 0.02;
    var besideGlass = v.y > GLASS.top && v.y < GLASS.bottom;
    if ((touchesLeft || touchesRight) && besideGlass) {
      glassScene.drops.push({ x: touchesLeft ? GLASS.left - 0.015 : GLASS.right + 0.015, y: v.y, size: 0.012 });
      glassScene.vapour[i] = newVapour();
    }
  }

  // Drops grow a little and slide down the glass
  for (var j = glassScene.drops.length - 1; j >= 0; j--) {
    var drop = glassScene.drops[j];
    drop.size = Math.min(0.02, drop.size + dt * 0.004);
    drop.y += dt * 0.02;
    if (drop.y > GLASS.bottom) glassScene.drops.splice(j, 1);
  }
  if (glassScene.drops.length > 30) glassScene.drops.shift();
}

// Draws the table, the glass with ice water, vapour and drops
function drawGlassScene() {
  var canvas = glassScene.canvas;
  var c = glassScene.ctx;
  var width = Math.round(canvas.getBoundingClientRect().width);
  var ratio = window.devicePixelRatio || 1;
  if (width && width !== glassScene.size) {
    glassScene.size = width;
    canvas.width = width * ratio;
    canvas.height = width * ratio;
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  var w = glassScene.size;
  if (!w) return;
  var styles = getComputedStyle(document.documentElement);
  var liquidColour = styles.getPropertyValue("--liquid").trim();
  var gasColour = styles.getPropertyValue("--gas").trim();
  var lineColour = styles.getPropertyValue("--muted").trim();

  c.clearRect(0, 0, w, w);

  // Table
  c.fillStyle = lineColour;
  c.fillRect(0, GLASS.bottom * w, w, 4);

  // Ice water inside the glass
  c.fillStyle = liquidColour;
  c.globalAlpha = 0.25;
  c.fillRect(GLASS.left * w, 0.42 * w, (GLASS.right - GLASS.left) * w, (GLASS.bottom - 0.42) * w);
  c.globalAlpha = 0.8;
  c.fillStyle = "#ffffff";
  c.fillRect(0.41 * w, 0.45 * w, 0.08 * w, 0.08 * w);
  c.fillRect(0.51 * w, 0.5 * w, 0.08 * w, 0.08 * w);
  c.globalAlpha = 1;

  // Glass outline
  c.strokeStyle = lineColour;
  c.lineWidth = 3;
  c.strokeRect(GLASS.left * w, GLASS.top * w, (GLASS.right - GLASS.left) * w, (GLASS.bottom - GLASS.top) * w);

  // Water vapour in the air
  c.fillStyle = gasColour;
  for (var i = 0; i < glassScene.vapour.length; i++) {
    c.beginPath();
    c.arc(glassScene.vapour[i].x * w, glassScene.vapour[i].y * w, 0.018 * w, 0, Math.PI * 2);
    c.fill();
  }

  // Water drops on the glass
  c.fillStyle = liquidColour;
  for (var j = 0; j < glassScene.drops.length; j++) {
    c.beginPath();
    c.arc(glassScene.drops[j].x * w, glassScene.drops[j].y * w, glassScene.drops[j].size * w, 0, Math.PI * 2);
    c.fill();
  }

  // Legend
  c.font = "600 15px Nunito, sans-serif";
  c.fillStyle = gasColour;
  c.fillText(t("lo4Vapour"), 12, 24);
  c.fillStyle = liquidColour;
  c.fillText(t("lo4Drop"), 12, 46);
}

function animateGlassScene(now) {
  var dt = Math.min(0.05, (now - glassScene.lastTime) / 1000);
  glassScene.lastTime = now;
  if (glassScene.canvas.offsetParent !== null) {   // only when LO4 is showing
    stepGlassScene(dt);
    drawGlassScene();
  }
  requestAnimationFrame(animateGlassScene);
}


// -----------------------------------------------------
// SECTION: Set up all quizzes (called once by main.js)
// Creates the particle boxes and connects the buttons.
// -----------------------------------------------------
function setupQuizzes() {
  setupLo1();

  lo2Box = new ParticleBox(document.getElementById("lo2-canvas"), "solid");
  document.getElementById("lo2-check").onclick = checkLo2;
  document.getElementById("lo2-next").onclick = nextLo2;

  lo3Box = new ParticleBox(document.getElementById("lo3-canvas"), "gas");
  document.getElementById("lo3-check").onclick = checkLo3;
  document.getElementById("lo3-next").onclick = nextLo3;
  requestAnimationFrame(animateLo3Bar);

  document.getElementById("lo4-check").onclick = checkLo4;
  document.getElementById("lo4-next").onclick = nextLo4;
  setupGlassScene();
}
