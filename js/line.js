
import { Shape } from "./shape.js";

export class Line extends Shape {
    draw(ctx) {
        ctx.save();

        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.moveTo(this.x1, this.y1);
        ctx.lineTo(this.x2, this.y2);
        ctx.stroke();

        ctx.restore();
    }
}
