
import { Shape } from "./shape.js";

export class Point extends Shape {
    constructor(x, y) {
        super(x, y, x, y);
    }

    draw(ctx) {
        ctx.save();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(this.x1, this.y1, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}
