
import { Shape } from "./shape.js";

export class Rectangle extends Shape {
    draw(ctx) {
        ctx.save();

        const x = Math.min(this.x1, this.x2);
        const y = Math.min(this.y1, this.y2);
        const width = Math.abs(this.x2 - this.x1);
        const height = Math.abs(this.y2 - this.y1);

        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;

        ctx.strokeRect(x, y, width, height);

        ctx.restore();
    }
}
