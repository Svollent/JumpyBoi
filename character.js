let player;
let platform;
let platform2;
let platform3;
let direction = 1;
let gameOver = false;
let gameStarted = false;

function setup() {
  createCanvas(400, 600);

  player = {
    x: 200,
    y: 400,
    size: 35,
    velocityY: 0,
    gravity: 0.4,
    jumpForce: -10,
    speed: 5,
  };

  //first platform
  platform = {
    x: 150,
    y: 500,
    w: 100,
    h: 12,
  };

  //second platform
  platform2 = {
    x: 100,
    y: 300,
    w: 100,
    h: 12,
  };

  platform3 = {
    x: 250,
    y: 400,
    w: 100,
    h: 12,
  };
}

function draw() {
  background(200);

  // Start game button
  if (!gameStarted) {
    fill(150, 50, 100);
    noStroke();
    rect(75, 300, 250, 75);
    fill(255);
    textFont("Comic Sans MS");
    textSize(48);
    textAlign(CENTER, CENTER);
    text("Start game", 200, 340);
    return;
  }

  //show game over when character falls out the screen
  if (gameOver) {
    drawGameOverScreen();
    return;
  }

  //first platform appearance
  drawPlatform(platform);

  //second platform appearance
  noStroke();
  fill(150, 150, 150);
  rect(platform2.x, platform2.y, platform2.w, platform2.h);
  fill(100, 100, 100);
  circle(platform2.x + 6, platform2.y + 3, 4);
  circle(platform2.x + 18, platform2.y + 3, 4);
  circle(platform2.x + 30, platform2.y + 3, 4);
  circle(platform2.x + 42, platform2.y + 3, 4);
  circle(platform2.x + 54, platform2.y + 3, 4);
  circle(platform2.x + 66, platform2.y + 3, 4);
  circle(platform2.x + 80, platform2.y + 3, 4);
  circle(platform2.x + 92, platform2.y + 3, 4);
  circle(platform2.x + 6, platform2.y + 9, 4);
  circle(platform2.x + 18, platform2.y + 9, 4);
  circle(platform2.x + 30, platform2.y + 9, 4);
  circle(platform2.x + 42, platform2.y + 9, 4);
  circle(platform2.x + 54, platform2.y + 9, 4);
  circle(platform2.x + 66, platform2.y + 9, 4);
  circle(platform2.x + 80, platform2.y + 9, 4);
  circle(platform2.x + 92, platform2.y + 9, 4);

  //third platform appearance
  noStroke();
  fill(100, 100, 200);
  rect(platform3.x, platform3.y, platform3.w, platform3.h);
  fill(75, 75, 150);
  circle(platform3.x + 6, platform3.y + 3, 4);
  circle(platform3.x + 18, platform3.y + 3, 4);
  circle(platform3.x + 30, platform3.y + 3, 4);
  circle(platform3.x + 42, platform3.y + 3, 4);
  circle(platform3.x + 54, platform3.y + 3, 4);
  circle(platform3.x + 66, platform3.y + 3, 4);
  circle(platform3.x + 80, platform3.y + 3, 4);
  circle(platform3.x + 92, platform3.y + 3, 4);
  circle(platform3.x + 6, platform3.y + 9, 4);
  circle(platform3.x + 18, platform3.y + 9, 4);
  circle(platform3.x + 30, platform3.y + 9, 4);
  circle(platform3.x + 42, platform3.y + 9, 4);
  circle(platform3.x + 54, platform3.y + 9, 4);
  circle(platform3.x + 66, platform3.y + 9, 4);
  circle(platform3.x + 80, platform3.y + 9, 4);
  circle(platform3.x + 92, platform3.y + 9, 4);

  // Player physics
  player.velocityY += player.gravity;
  player.y += player.velocityY;

  // Horizontal movement
  if (keyIsDown(LEFT_ARROW)) {
    player.x -= player.speed;
    direction = -1;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    player.x += player.speed;
    direction = 1;
  }

  // Wrap around screen
  if (player.x < -17) {
    player.x = width + 17;
  }

  if (player.x > width + 17) {
    player.x = -17;
  }

  // Player hitbox
  let feetLeft = player.x - 17;
  let feetRight = player.x + 17;
  let feetBottom = player.y + 27;
  let feetPreviousBottom = feetBottom - player.velocityY;

  // Collision with first platform
  if (
    player.velocityY > 0 &&
    feetRight > platform.x &&
    feetLeft < platform.x + platform.w &&
    feetPreviousBottom <= platform.y &&
    feetBottom >= platform.y
  ) {
    player.velocityY = player.jumpForce;
  }

  // Collision with second platform
  if (
    player.velocityY > 0 &&
    feetRight > platform2.x &&
    feetLeft < platform2.x + platform2.w &&
    feetPreviousBottom <= platform2.y &&
    feetBottom >= platform2.y
  ) {
    player.velocityY = player.jumpForce;
  }

  // Game Over if player falls below the screen
  if (player.y > height + 50) {
    gameOver = true;
  }

  // Draw Among Us character
  push();

  translate(player.x, player.y);
  scale(0.33 * direction, 0.33);
  translate(-75, -55);

  noStroke();
  fill(250, 0, 0);

  // Backpack
  rect(0, 25, 55, 75, 15);

  // Body
  rect(25, 0, 100, 110, 40, 40, 20, 20);

  // Feet
  rect(25, 70, 40, 70, 12);
  rect(85, 70, 40, 70, 12);

  // Visor
  fill(0, 150, 250);
  stroke(0, 80, 130);
  strokeWeight(2);
  rect(65, 25, 65, 35, 18);

  // Visor shine
  noStroke();
  fill(180, 230, 255);
  ellipse(82, 33, 15, 7);

  pop();
}

// Platform drawing function (WITH STRIPES)
function drawPlatform(p) {
  noStroke();
  fill(255, 220, 0);
  rect(p.x, p.y, p.w, p.h, 3);

  // Save canvas settings
  drawingContext.save();

  // Clip to platform
  drawingContext.beginPath();
  drawingContext.rect(p.x, p.y, p.w, p.h);
  drawingContext.clip();

  // Black diagonal stripes
  stroke(0);
  strokeWeight(7);

  for (let i = p.x - 20; i < p.x + p.w + 20; i += 20) {
    line(i, p.y + p.h, i + 15, p.y);
  }

  // Restore canvas settings
  drawingContext.restore();

  noStroke();
}

function drawGameOverScreen() {
  background(220);
  fill(0);
  textFont("Comic Sans MS");
  textSize(48);
  textAlign(CENTER, CENTER);
  text("Score:", 200, 50);
  fill(50, 50, 125);
  noStroke(0);
  rect(25, 125, 350, 300);
  fill(100, 100, 150);
  rect(50, 150, 300, 250);
  circle(360, 140, 15, 15);
  circle(360, 410, 15, 15);
  circle(40, 140, 15, 15);
  circle(40, 410, 15, 15);
  fill(50, 50, 125);
  rect(75, 185, 250, 75);
  fill(255);
  textFont("Comic Sans MS");
  textSize(48);
  textAlign(CENTER, CENTER);
  text("Game over", 200, 225);
  fill(150, 50, 100);
  rect(75, 300, 250, 75);
  fill(255);
  textFont("Comic Sans MS");
  textSize(48);
  textAlign(CENTER, CENTER);
  text("Play Again", 200, 340);
}

// Button controls
function mousePressed() {
  //start game button
  if (
    !gameStarted &&
    mouseX > 75 &&
    mouseX < 325 &&
    mouseY > 300 &&
    mouseY < 375
  ) {
    gameStarted = true;
  }

  //play
  else if (
    gameOver &&
    mouseX > 75 &&
    mouseX < 325 &&
    mouseY > 300 &&
    mouseY < 375
  ) {
    player.x = 200;
    player.y = 400;
    player.velocityY = 0;
    gameOver = false;
  }
}
