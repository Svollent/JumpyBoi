import Character from "./character.js";

const scroll_line = 200;


let mortyImg;
let char;

function preload() {
    mortyImg = loadImage('guccimorty-removebg-preview.png');
}

function setup() {
    createCanvas(400, 600);
    imageMode(CENTER);
    char = new Character(200, 400, 100, 150, mortyImg);
}

function draw() {
    background(255);
    char.draw();
    char.update();
}

function keyPressed() {
    char.isJumping = true;
}
