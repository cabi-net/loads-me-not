// loads me, loads me not

let msg = 'loading...';
let button;
let petalCount = 10;   // steps remaining; controls rotation speed
let state = 'loading'; // 'loading' | 'over'
let bianzhidai;

function preload() {
  bianzhidai = loadFont('assets/fonts/bianzhidai/bianzhidai-2.0-main/fonts/bianzhidai_noBG/WOFF/bianzhidai_noBG-Bubble.woff');
}

function positionButton() {
  let fontSize = max(14, floor(width * 0.03));
  button.style('font-size', fontSize + 'px');
  button.position(width - width * 0.18, height - height * 0.1);
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(8);
  button = createButton('pluck', 'loads me');
  button.style('cursor', 'pointer');
  button.mousePressed(pluck);
  positionButton();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  positionButton();
}

// Draws text along an arc from startAngle to endAngle (p5 angles, increasing = clockwise).
// Characters face outward, readable from outside the circle.
function drawArcText(txt, cx, cy, r, startAngle, endAngle, tSize) {
  let totalArc = endAngle - startAngle;
  let angleStep = txt.length > 1 ? totalArc / (txt.length - 1) : 0;

  push();
  textFont(bianzhidai);
  textSize(tSize);
  textAlign(CENTER, CENTER);
  fill(255);
  noStroke();

  for (let i = 0; i < txt.length; i++) {
    let a = startAngle + i * angleStep;
    push();
    translate(cx + r * cos(a), cy + r * sin(a));
    rotate(a + HALF_PI);
    text(txt[i], 0, 0);
    pop();
  }
  pop();
}

function draw() {
  background(0, 0, 200, petalCount === 1 ? 255 : 100);

  // status message
  textFont(bianzhidai);
  let tSize = width * 0.08;
  textSize(tSize);
  fill(255);
  noStroke();
  text(msg, 50, tSize * 1.2);

  // stem
  stroke(0, 255, 50);
  strokeWeight(8);
  line(width / 2, height, width / 2, height / 2);

  // flower center
  noStroke();
  fill(255, 255, 0);
  circle(width / 2, height / 2, 50);

  // rotating petal(s)
  if (state !== 'over') {
    push();
      translate(width / 2, height / 2);
      rotate(petalCount === 1 ? radians(frameCount * 36) : radians(360 / petalCount * (frameCount % petalCount)));
      ellipseMode(CORNER);
      fill(255);
      ellipse(20, -25, 100, 50);
    pop();
  }

  // cursor: pointer over core when clickable
  if (state === 'over' && dist(mouseX, mouseY, width / 2, height / 2) < 140) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }

  // 'try again' arched over the top of the circle when over.
  // Arc goes from left side of stem (PI) over the top (3*PI/2) to right side (TWO_PI).
  if (state === 'over') {
    drawArcText('try again', width / 2, height / 2, 120, PI + 0.15, TWO_PI - 0.15, 36);
  }
}

function mousePressed() {
  if (state === 'over') {
    let d = dist(mouseX, mouseY, width / 2, height / 2);
    if (d < 140) {
      petalCount = 10;
      state = 'loading';
      msg = 'loading...';
      button.elt.textContent = 'pluck';
      button.value('loads me');
      button.show();
      loop();
      redraw();
    }
  }
}

function pluck() {
  petalCount -= 1;

  // switch between 'loads me' and 'loads me not'
  msg = button.value();
  button.value(msg === 'loads me' ? 'loads me not' : 'loads me');

  if (petalCount === 0) {
    state = 'over';
    button.hide();
    loop(); // keep running so background paints over the last petal
    return;
  }

  if (msg === 'loads me not') {
    redraw();
    noLoop();
  } else {
    loop();
  }
}
