
import { Shape } from "./shape.js";

export class Ellipse extends Shape {
    draw(ctx) {
        ctx.save();

        const centerX = this.x1;
        const centerY = this.y1;

        const radiusX = Math.abs(this.x2 - this.x1);
        const radiusY = Math.abs(this.y2 - this.y1);

        ctx.beginPath();
        ctx.ellipse(
            centerX,
            centerY,
            radiusX,
            radiusY,
            0,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "gray";
        ctx.fill();

        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.restore();
    }
}
