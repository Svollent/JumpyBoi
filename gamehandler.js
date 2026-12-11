import Character from "./character.js";
import platform from "./platforms.js";

//two types of platforms currently, 

const scroll_line = 200;

let char;
let platforms = [];

function setup() {
    createCanvas(400, 600);
    imageMode(CENTER);
    char = new Character(200, 400);
    platforms.push(new platform(100, 300, 1));
    platforms.push(new platform(200, 400, 2));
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
}

function keyPressed() {
    if (keyCode === UP_ARROW && char.onPlatform == true ||  key === ' ' && char.onPlatform == true) {
        char.isJumping = true;
        char.onPlatform = false;
    }
}
