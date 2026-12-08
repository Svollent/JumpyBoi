let player;
let platform;
let direction = 1;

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

  platform = {
    x: 150,
    y: 500,
    w: 100,
    h: 12,
  };
}

function draw() {
  background(220);

  //platform
  fill(50, 180, 80);
  rect(platform.x, platform.y, platform.w, platform.h, 6);

  //player physics
  player.velocityY += player.gravity;
  player.y += player.velocityY;

  //horizontal movement
  if (keyIsDown(LEFT_ARROW)) {
    player.x -= player.speed;
    direction = -1;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    player.x += player.speed;
    direction = 1;
  }

  // Wrap around screen
  if (player.x < -player.size / 2) {
    player.x = width + player.size / 2;
  }

  if (player.x > width + player.size / 2) {
    player.x = -player.size / 2;
  }

  //character hitbox

  let feetLeft = player.x - 17;
  let feetRight = player.x + 17;
  let feetBottom = player.y + 27;
  let feetPreviousBottom = feetBottom - player.velocityY;

  //platform collision
  if (
    player.velocityY > 0 &&
    feetRight > platform.x &&
    feetLeft < platform.x + platform.w &&
    feetPreviousBottom <= platform.y &&
    feetBottom >= platform.y
  ) {
    player.velocityY = player.jumpForce;
  }

  //character

  push();

  translate(player.x, player.y);
  scale(0.33 * direction, 0.33);
  translate(-75, -55);

  noStroke();
  fill(250, 0, 0);

  //bag
  rect(5, 20, 35, 75, 15);

  //body
  rect(25, 0, 100, 110, 40, 40, 20, 20);

  //feet
  rect(20, 80, 40, 55, 12);
  rect(85, 80, 40, 55, 12);

  //face
  fill(0, 150, 250);
  stroke(0, 80, 130);
  strokeWeight(2);
  rect(65, 25, 65, 35, 18);

  //face outlines
  noStroke();
  fill(180, 230, 255);
  ellipse(82, 33, 15, 7);

  pop();
}
