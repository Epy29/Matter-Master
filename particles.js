// =====================================================
// particles.js
// Draws the moving particles inside a <canvas> box.
// One "ParticleBox" can be a solid, a liquid or a gas, and it
// can change state smoothly (used by the lab and the quizzes).
// Based on the animation in the group mockup.
// =====================================================


// -----------------------------------------------------
// SECTION: Settings
// Positions and sizes are fractions of the box width
// (0 = left/top edge, 1 = right/bottom edge).
// -----------------------------------------------------
var PARTICLE_COUNT = 16;        // particles in every box
var PARTICLE_RADIUS = 0.05;     // size of one particle
var LIQUID_TOP = 0.55;          // liquid particles stay below this line
var STATE_SPEED = { solid: 0, liquid: 0.14, gas: 0.5 };
var STATE_COLOUR = { solid: "--solid", liquid: "--liquid", gas: "--gas" };
var allBoxes = [];              // every box on the page, animated together


// -----------------------------------------------------
// SECTION: Small helpers
// -----------------------------------------------------
function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

// Returns a speed in a random direction, e.g. {x: 0.1, y: -0.3}
function randomDirection(speed) {
  var angle = randomBetween(0, Math.PI * 2);
  return { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed };
}


// -----------------------------------------------------
// SECTION: Create a particle box
// canvas = the <canvas> element, state = "solid" / "liquid" / "gas".
// Each particle has a "home" spot used when it is a solid
// (a 4 x 4 block at the bottom of the box, like an ice cube).
// -----------------------------------------------------
function ParticleBox(canvas, state) {
  this.canvas = canvas;
  this.ctx = canvas.getContext("2d");
  this.size = 0;
  this.paused = false;
  this.particles = [];

  for (var i = 0; i < PARTICLE_COUNT; i++) {
    var col = i % 4;
    var row = Math.floor(i / 4);
    this.particles.push({
      homeX: 0.335 + col * 0.11,
      homeY: 0.57 + row * 0.11,
      x: 0, y: 0, vx: 0, vy: 0,
      phase: randomBetween(0, 6.28),
      phase2: randomBetween(0, 6.28)
    });
  }

  this.reset(state);
  allBoxes.push(this);
}


// -----------------------------------------------------
// SECTION: Reset - jump straight to a state (no transition)
// Used at the start of a quiz question.
// -----------------------------------------------------
ParticleBox.prototype.reset = function (state) {
  this.state = state;
  for (var i = 0; i < this.particles.length; i++) {
    var p = this.particles[i];
    var col = i % 4;
    var row = Math.floor(i / 4);

    if (state === "solid") {
      p.x = p.homeX;
      p.y = p.homeY;
    } else if (state === "liquid") {
      p.x = 0.14 + col * 0.24 + randomBetween(-0.03, 0.03);
      p.y = 0.58 + row * 0.11 + randomBetween(-0.02, 0.02);
    } else {
      p.x = randomBetween(0.1, 0.9);
      p.y = randomBetween(0.1, 0.9);
    }

    var move = randomDirection(STATE_SPEED[state]);
    p.vx = move.x;
    p.vy = move.y;
  }
};


// -----------------------------------------------------
// SECTION: Change state smoothly
// The particles keep their place and slowly start moving
// the new way (this is what makes melting, boiling, etc. visible).
// -----------------------------------------------------
ParticleBox.prototype.setState = function (newState) {
  if (newState === this.state) return;

  // A solid's particles are not moving, so give them a small push
  if (this.state === "solid") {
    for (var i = 0; i < this.particles.length; i++) {
      var move = randomDirection(0.05);
      this.particles[i].vx = move.x;
      this.particles[i].vy = move.y;
    }
  }
  this.state = newState;
};


// -----------------------------------------------------
// SECTION: Move the particles one small step
// dt = seconds since the last frame, time = total seconds.
// Solid: slide to the home spot and shake there.
// Liquid: wander at the bottom, never overlapping.
// Gas: fly fast and bounce off the walls.
// -----------------------------------------------------
ParticleBox.prototype.step = function (dt, time) {
  var targetSpeed = STATE_SPEED[this.state];

  for (var i = 0; i < this.particles.length; i++) {
    var p = this.particles[i];

    // Solid: ease towards the home spot, then vibrate
    if (this.state === "solid") {
      var goalX = p.homeX + Math.sin(time * 22 + p.phase) * 0.008;
      var goalY = p.homeY + Math.cos(time * 19 + p.phase2) * 0.008;
      var ease = Math.min(1, dt * 3);
      p.x += (goalX - p.x) * ease;
      p.y += (goalY - p.y) * ease;
      continue;
    }

    // Liquid: small random wobble, stay below the surface
    if (this.state === "liquid") {
      p.vx += randomBetween(-0.5, 0.5) * dt;
      p.vy += randomBetween(-0.5, 0.5) * dt;
      if (p.y < LIQUID_TOP) {
        p.y += (LIQUID_TOP - p.y) * Math.min(1, dt * 1.5);
        if (p.vy < 0) p.vy = -p.vy;
      }
    }

    // Keep each particle close to the speed of its state
    var speed = Math.hypot(p.vx, p.vy);
    if (speed < 0.001) {
      var move = randomDirection(targetSpeed);
      p.vx = move.x;
      p.vy = move.y;
    } else {
      var change = 1 + (targetSpeed / speed - 1) * Math.min(1, dt * 2);
      p.vx *= change;
      p.vy *= change;
    }

    // Move, then bounce off the four walls
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    var r = PARTICLE_RADIUS;
    if (p.x < r)     { p.x = r;     p.vx = Math.abs(p.vx); }
    if (p.x > 1 - r) { p.x = 1 - r; p.vx = -Math.abs(p.vx); }
    if (p.y < r)     { p.y = r;     p.vy = Math.abs(p.vy); }
    if (p.y > 1 - r) { p.y = 1 - r; p.vy = -Math.abs(p.vy); }
  }

  if (this.state === "liquid") this.pushApart();
};


// -----------------------------------------------------
// SECTION: Stop liquid particles from overlapping
// If two particles are too close, push them apart a little.
// -----------------------------------------------------
ParticleBox.prototype.pushApart = function () {
  var list = this.particles;
  var minGap = PARTICLE_RADIUS * 2.15;
  for (var a = 0; a < list.length; a++) {
    for (var b = a + 1; b < list.length; b++) {
      var dx = list[b].x - list[a].x;
      var dy = list[b].y - list[a].y;
      var distance = Math.hypot(dx, dy) || 0.001;
      if (distance < minGap) {
        var push = (minGap - distance) / distance * 0.5;
        list[a].x -= dx * push; list[a].y -= dy * push;
        list[b].x += dx * push; list[b].y += dy * push;
      }
    }
  }
};


// -----------------------------------------------------
// SECTION: Make the canvas sharp on any screen
// Matches the canvas pixels to its size on the page.
// -----------------------------------------------------
ParticleBox.prototype.fitToScreen = function () {
  var width = Math.round(this.canvas.getBoundingClientRect().width);
  var ratio = window.devicePixelRatio || 1;
  if (width && width !== this.size) {
    this.size = width;
    this.canvas.width = width * ratio;
    this.canvas.height = width * ratio;
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
};


// -----------------------------------------------------
// SECTION: Draw the box
// Colour follows the state. A liquid also gets a faint
// "water level" so pupils can see the surface.
// -----------------------------------------------------
ParticleBox.prototype.draw = function () {
  this.fitToScreen();
  var w = this.size;
  if (!w) return;
  var c = this.ctx;
  var colour = getComputedStyle(document.documentElement).getPropertyValue(STATE_COLOUR[this.state]).trim();

  c.clearRect(0, 0, w, w);

  if (this.state === "liquid") {
    c.fillStyle = colour;
    c.globalAlpha = 0.1;
    c.fillRect(0, (LIQUID_TOP - PARTICLE_RADIUS) * w, w, w);
    c.globalAlpha = 1;
  }

  for (var i = 0; i < this.particles.length; i++) {
    var p = this.particles[i];
    c.beginPath();
    c.arc(p.x * w, p.y * w, PARTICLE_RADIUS * w, 0, Math.PI * 2);
    c.fillStyle = colour;
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = "rgba(255,255,255,0.55)";
    c.stroke();
  }
};


// -----------------------------------------------------
// SECTION: Animation loop
// Runs about 60 times a second. Only boxes on the screen
// that is showing are moved and drawn.
// -----------------------------------------------------
var lastFrameTime = performance.now();
var animationClock = 0;

function animateAllBoxes(now) {
  var dt = Math.min(0.05, (now - lastFrameTime) / 1000);
  lastFrameTime = now;
  animationClock += dt;

  for (var i = 0; i < allBoxes.length; i++) {
    var box = allBoxes[i];
    if (box.canvas.offsetParent === null) continue;   // its screen is hidden
    if (!box.paused) box.step(dt, animationClock);
    box.draw();
  }
  requestAnimationFrame(animateAllBoxes);
}

requestAnimationFrame(animateAllBoxes);
