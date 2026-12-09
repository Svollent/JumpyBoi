export default class platform {
    constructor(x, y, w, h) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
    }

    draw() {
        fill(0, 200, 0);
        rect(this.y, this.y, this.w, this.h);
    }

}
