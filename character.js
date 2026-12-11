
export default class Character {
    constructor(x, y, sizeX, sizeY, img) {
        this.x = x;
        this.y = y;
        this.sizeX = sizeX;
        this.sizeY = sizeY;
        this.img = img;

        this.vy = 0;
        this.strength = -15;
        this.gravity = 1;

        this.isJumping = false;
        this.isFalling = false;
    }

    update() {
        if (this.isJumping) {
            this.updateJump();
        }

        if (this.isFalling) {
            this.falling();
        }
    }

    draw() {
        // Among Us character, centered on (this.x, this.y)
        push();

        translate(this.x, this.y);
        scale(0.33);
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

    updateJump() {
        this.vy = this.strength;
        this.strength += this.gravity;
        this.y += this.vy;
        if (this.strength >= 0) {
            this.isJumping = false;
            this.strength = -15;
            this.isFalling = true;
        }
    }

    falling() {
        this.vy += this.gravity;
        this.y += this.vy;
    }
}
