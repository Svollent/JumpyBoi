// character.js
// The player character: holds its own position, movement and jump state,
// and knows how to update and draw itself.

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
        fill(255, 221, 51);
        image(this.img, this.x, this.y, this.sizeX, this.sizeY);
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
