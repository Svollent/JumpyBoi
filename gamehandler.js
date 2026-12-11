import Character from "./character.js";
import platform from "./platforms.js";

//two types of platforms currently, 

const scroll_line = 200;


let mortyImg;
let char;
let platforms = [];
function preload() {
    mortyImg = loadImage('guccimorty-removebg-preview.png');
}

function setup() {
    createCanvas(400, 600);
    imageMode(CENTER);
    char = new Character(200, 400, 100, 150, mortyImg);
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
}

function keyPressed() {
    if (!char.isJumping && !char.isFalling) {
        char.isJumping = true;
    }
}
