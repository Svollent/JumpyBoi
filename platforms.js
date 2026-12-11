export default class platform {
    constructor(x, y, whichPlatform) {
        this.wP = whichPlatform;
        this.x = x;
        this.y = y;

        if (this.wP == 1){
            this.w = 100;
            this.h = 12;
        }
        if (this.wP == 2){
            this.w = 100;
            this.h = 12;
        }
    }

    draw() {
        if (this.wP == 1){
            noStroke();
            fill(150, 150, 150);
            rect(this.x, this.y, this.w, this.h);
            fill(100, 100, 100);
            circle(this.x + 6, this.y + 3, 4);
            circle(this.x + 18, this.y + 3, 4);
            circle(this.x + 30, this.y + 3, 4);
            circle(this.x + 42, this.y + 3, 4);
            circle(this.x + 54, this.y + 3, 4);
            circle(this.x + 66, this.y + 3, 4);
            circle(this.x + 80, this.y + 3, 4);
            circle(this.x + 92, this.y + 3, 4);
            circle(this.x + 6, this.y + 9, 4);
            circle(this.x + 18, this.y + 9, 4);
            circle(this.x + 30, this.y + 9, 4);
            circle(this.x + 42, this.y + 9, 4);
            circle(this.x + 54, this.y + 9, 4);
            circle(this.x + 66, this.y + 9, 4);
            circle(this.x + 80, this.y + 9, 4);
            circle(this.x + 92, this.y + 9, 4);
        }

        
        if (this.wP == 2){
            noStroke();
            fill(255, 220, 0);
            rect(this.x, this.y, this.w, this.h, 3);

            // Save canvas settings
            drawingContext.save();

            // Clip to platform so stripes don't spill outside it
            drawingContext.beginPath();
            drawingContext.rect(this.x, this.y, this.w, this.h);
            drawingContext.clip();

            // Black diagonal stripes
            stroke(0);
            strokeWeight(7);
            for (let i = this.x - 20; i < this.x + this.w + 20; i += 20) {
                line(i, this.y + this.h, i + 15, this.y);
            }

            // Restore canvas settings
            drawingContext.restore();
            noStroke();
        }
    }

}
