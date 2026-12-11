import Character from "./character.js";
import platform from "./platforms.js";
import { drawGameOverScreen } from "./gameover.js";

//two types of platforms currently

const scroll_line = 200;

let gameover = false;

let char;
let platforms = [];
let newplatformY;

function setup() {
  createCanvas(400, 600);
  imageMode(CENTER);
  char = new Character(200, 562);
  platforms.push(new platform(150, 590, 2));
}

function draw() {
  background(255);
  char.update();
  for (let i = 0; i < platforms.length; i++) {
    platforms[i].draw();
  }
  char.draw();
  char.checkPlatform(platforms);
  char.direction();
  goingUpOnATuesday();
  platformGenerator();
  gameoverlol();
}

function keyPressed() {
  if (
    (keyCode === UP_ARROW && char.onPlatform == true) ||
    (key === " " && char.onPlatform == true)
  ) {
    char.isJumping = true;
    char.onPlatform = false;
  }
}

//this is my custom generator made from scratch, might not be the best solution but it works and a like it,
function platformGenerator() {
  if (platforms.at(-1).y > 50) {
    newplatformY = platforms.at(-1).y - randomInt(50, 100);
    newplatformX = randomInt(0, 320);
    platformType = randomInt(1, 2);
    platforms.push(new platform(newplatformX, newplatformY, platformType));
  }
}

//random numbers for any usecase(generating new platforms)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function goingUpOnATuesday() {
  if (char.y < scroll_line) {
    const difference = scroll_line - char.y;
    char.y = scroll_line;
    for (let p of platforms) {
      p.y += difference;
    }
  }
}

//detects if game is over
function gameoverlol() {
  if (char.y > 610) {
    gameover = true;
    drawGameOverScreen();
  }
}
