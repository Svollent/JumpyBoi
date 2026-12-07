let player;
let platform;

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

  // Draw platform
  fill(50, 180, 80);
  rect(platform.x, platform.y, platform.w, platform.h, 6);

  // Player physics
  player.velocityY += player.gravity;
  player.y += player.velocityY;

  // Horizontal movement
  if (keyIsDown(LEFT_ARROW)) {
    player.x -= player.speed;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    player.x += player.speed;
  }

  // Wrap around screen
  if (player.x < -player.size / 2) {
    player.x = width + player.size / 2;
  }

  if (player.x > width + player.size / 2) {
    player.x = -player.size / 2;
  }

  // Among Us character hitbox

  let feetLeft = player.x - 17;
  let feetRight = player.x + 17;
  let feetBottom = player.y + 27;
  let feetPreviousBottom = feetBottom - player.velocityY;

  // Platform collision
  if (
    player.velocityY > 0 &&
    feetRight > platform.x &&
    feetLeft < platform.x + platform.w &&
    feetPreviousBottom <= platform.y &&
    feetBottom >= platform.y
  ) {
    player.velocityY = player.jumpForce;
  }

  // AMONG US CHARACTER (1/3 SIZE)

  push();

  translate(player.x - 25, player.y - 13);
  scale(0.33);

  noStroke();
  fill(250, 0, 0);

  // Backpack
  rect(5, 20, 35, 75, 15);

  // Body
  rect(25, 0, 100, 110, 40, 40, 20, 20);

  // Feet
  rect(20, 80, 40, 55, 12);
  rect(85, 80, 40, 55, 12);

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
