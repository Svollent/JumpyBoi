import platform from "./platforms";

export default class Character {
    constructor(x, y) {
        this.x = x;
        this.y = y;

        this.characterOffsetY = 28;

        this.vy = 0;
        this.strength = -15;
        this.gravity = 1;
        this.horizontalSpeed = 6.7;

        this.isJumping = false;
        this.isFalling = false;
        this.onPlatform = true;
        this.facing = 1;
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
        scale(0.33 * this.facing, 0.33);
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


    // character can move left
    direction() {

      if (keyIsDown(LEFT_ARROW) && this.isJumping == true || keyIsDown(LEFT_ARROW) && this.isFalling == true){
        this.x = this.x - this.horizontalSpeed 
        this.facing = -1;
      }
      if (keyIsDown(RIGHT_ARROW) && this.isJumping == true || keyIsDown(RIGHT_ARROW) && this.isFalling == true){
        this.x = this.x + this.horizontalSpeed
        this.facing = 1;
      }
    }

    falling() {
        this.vy += this.gravity;
        this.y += this.vy;
    }



    checkPlatform(platforms){

      if (this.isFalling == true){
 
        const feetNow = this.y + this.characterOffsetY;
        this.bottom = feetNow + this.vy;
        this.left = this.x - 20;
        this.right = this.x + 20;

        for (let i = 0; i < platforms.length; i++){
          const p = platforms[i];
          const overlapsX = p.x <= this.right && p.x + p.w >= this.left;

          if (feetNow <= p.y && this.bottom >= p.y && overlapsX){
            this.vy = 0;
            this.isFalling = false;
            this.y = platforms[i].y - this.characterOffsetY;
            this.onPlatform = true;
            break;

          }
        }
      }

    }
}
